#!/usr/bin/env bun
/**
 * Put the posts that are due today live and announce them.
 *
 * A post with a later date goes live on its date: the blog pages and feeds
 * are made again at most once an hour (see src/app/blog/layout.tsx). The
 * blog-scheduled workflow runs this script each morning. For each post
 * dated today, it:
 *
 *   1. waits until the post is in the live blog feed,
 *   2. posts it to Bluesky (when the Bluesky secrets are set),
 *   3. tells IndexNow about the new URL,
 *   4. emails you (with Resend) ready text and one-tap compose links for
 *      X and Threads, and for Bluesky when the job did not post there.
 *      Without Resend set up, it opens a GitHub issue with the same links.
 *
 * Usage:
 *   bun run scripts/blog-announce.ts [--slug <slug>] [--dry-run] [--html]
 *
 * --slug announces one live post, whatever its date (to run a missed day
 * again). --dry-run prints the text and changes nothing, and --html adds the
 * email HTML to it.
 *
 * Env: BLUESKY_HANDLE, BLUESKY_APP_PASSWORD,
 * RESEND_API_KEY, BLOG_EMAIL_TO, BLOG_EMAIL_FROM, GITHUB_TOKEN,
 * GITHUB_REPOSITORY. Each step without its env is skipped.
 */

import { blogToday, getPost, isPostLive } from "../src/lib/blog";
import { posts, siteUrl } from "../src/lib/defs";
import type { BlogPost } from "../src/lib/types";

const INDEXNOW_KEY = "b50015c50401484e98e280f0981a9a69";
const FEED_URL = `${siteUrl}/blog/feed.xml`;
const WAIT_MS = 20 * 60_000;
const POLL_MS = 30_000;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const slugArg = args.includes("--slug")
  ? args[args.indexOf("--slug") + 1]
  : undefined;

const timeout = () => AbortSignal.timeout(30_000);
const env = (name: string) => process.env[name]?.trim() || undefined;
const postUrl = (post: BlogPost) => `${siteUrl}/blog/${post.slug}`;

// --- Text for each network --------------------------------------------

const graphemes = (text: string) => [
  ...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text),
];

// Cut text to `max` graphemes, at a word break where possible.
export function clip(text: string, max: number): string {
  const parts = graphemes(text);
  if (parts.length <= max) {
    return text;
  }
  const cut = parts
    .slice(0, max - 1)
    .map((part) => part.segment)
    .join("");
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.6 ? cut.slice(0, space) : cut).trimEnd() + "…";
}

export function socialBase(post: BlogPost): string {
  return post.social ?? `${post.title}\n\n${post.description}`;
}

export interface SocialText {
  bluesky: string; // the link goes in a facet and a link card
  x: string;
  threads: string;
}

export function socialText(post: BlogPost): SocialText {
  const base = socialBase(post);
  const url = postUrl(post);
  // Bluesky allows 300 graphemes. The text shows the URL without https://.
  const shortUrl = url.replace(/^https:\/\//, "");
  return {
    bluesky: `${clip(base, 300 - shortUrl.length - 2)}\n\n${shortUrl}`,
    // X counts each link as 23 characters, out of 280.
    x: `${clip(base, 280 - 23 - 2)}\n\n${url}`,
    threads: `${clip(base, 500 - url.length - 2)}\n\n${url}`,
  };
}

export function composeLinks(text: SocialText, post: BlogPost) {
  const q = encodeURIComponent;
  return {
    bluesky: `https://bsky.app/intent/compose?text=${q(text.bluesky.replace(/\S+$/, postUrl(post)))}`,
    x: `https://x.com/intent/post?text=${q(text.x)}`,
    threads: `https://www.threads.com/intent/post?text=${q(text.threads)}`,
  };
}

// --- Wait until live ---------------------------------------------------

async function liveFeed(): Promise<string> {
  const response = await fetch(`${FEED_URL}?t=${Date.now()}`, {
    signal: timeout(),
    headers: { "Cache-Control": "no-cache" },
  });
  return response.ok ? response.text() : "";
}

// Wait until each post is in the live feed. Returns the posts that are.
async function waitUntilLive(due: BlogPost[]): Promise<BlogPost[]> {
  const deadline = Date.now() + WAIT_MS;
  for (;;) {
    const feed = await liveFeed().catch(() => "");
    const live = due.filter((post) => feed.includes(postUrl(post)));
    if (live.length === due.length || Date.now() > deadline) {
      return live;
    }
    console.log(`Waiting for the feed (${live.length}/${due.length} live)...`);
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
  }
}

// --- Bluesky -----------------------------------------------------------

const BSKY = "https://bsky.social/xrpc";

async function xrpc<T>(
  method: string,
  init: { token?: string; body?: BodyInit; type?: string; query?: string }
): Promise<T> {
  const response = await fetch(
    `${BSKY}/${method}${init.query ? `?${init.query}` : ""}`,
    {
      method: init.body ? "POST" : "GET",
      body: init.body,
      signal: timeout(),
      headers: {
        ...(init.token ? { Authorization: `Bearer ${init.token}` } : {}),
        ...(init.body
          ? { "Content-Type": init.type ?? "application/json" }
          : {}),
      },
    }
  );
  if (!response.ok) {
    throw new Error(`${method}: ${response.status} ${await response.text()}`);
  }
  return response.json() as Promise<T>;
}

// The og:image of the live page, as bytes, or null.
async function ogImage(url: string): Promise<Blob | null> {
  const html = await fetch(url, { signal: timeout() }).then((r) => r.text());
  const match = html.match(
    /<meta[^>]+property="og:image"[^>]+content="([^"]+)"/
  );
  if (!match) {
    return null;
  }
  const image = await fetch(match[1].replace(/&amp;/g, "&"), {
    signal: timeout(),
  }).then((r) => r.blob());
  // Bluesky refuses a thumb over 1 MB.
  return image.size < 1_000_000 ? image : null;
}

async function postToBluesky(
  post: BlogPost,
  text: string
): Promise<string | null> {
  const handle = env("BLUESKY_HANDLE");
  const password = env("BLUESKY_APP_PASSWORD");
  if (!handle || !password) {
    return null;
  }
  const url = postUrl(post);
  const session = await xrpc<{ accessJwt: string; did: string }>(
    "com.atproto.server.createSession",
    { body: JSON.stringify({ identifier: handle, password }) }
  );
  const token = session.accessJwt;
  const webUrl = (uri: string) =>
    `https://bsky.app/profile/${session.did}/post/${uri.split("/").pop()}`;

  // Do not post the same link twice, for example when the job runs again.
  const recent = await xrpc<{
    feed: { post: { uri: string; embed?: { external?: { uri: string } } } }[];
  }>("app.bsky.feed.getAuthorFeed", {
    token,
    query: `actor=${session.did}&limit=50&filter=posts_no_replies`,
  });
  const earlier = recent.feed.find(
    (item) => item.post.embed?.external?.uri === url
  );
  if (earlier) {
    console.log(`Bluesky: already posted (${webUrl(earlier.post.uri)}).`);
    return webUrl(earlier.post.uri);
  }

  const image = await ogImage(url).catch(() => null);
  const thumb = image
    ? (
        await xrpc<{ blob: unknown }>("com.atproto.repo.uploadBlob", {
          token,
          body: image,
          type: image.type || "image/png",
        })
      ).blob
    : undefined;

  // A facet makes the URL text a link. Its offsets count UTF-8 bytes.
  const shown = text.slice(text.lastIndexOf("\n") + 1);
  const bytes = new TextEncoder();
  const byteStart = bytes.encode(
    text.slice(0, text.length - shown.length)
  ).length;
  const record = {
    $type: "app.bsky.feed.post",
    text,
    createdAt: new Date().toISOString(),
    langs: ["en"],
    facets: [
      {
        index: { byteStart, byteEnd: byteStart + bytes.encode(shown).length },
        features: [{ $type: "app.bsky.richtext.facet#link", uri: url }],
      },
    ],
    embed: {
      $type: "app.bsky.embed.external",
      external: {
        uri: url,
        title: post.title,
        description: post.description,
        thumb,
      },
    },
  };
  const created = await xrpc<{ uri: string }>("com.atproto.repo.createRecord", {
    token,
    body: JSON.stringify({
      repo: session.did,
      collection: "app.bsky.feed.post",
      record,
    }),
  });
  console.log(`Bluesky: posted ${webUrl(created.uri)}.`);
  return webUrl(created.uri);
}

// --- IndexNow, the email and the GitHub issue --------------------------

async function indexNow(urls: string[]) {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    signal: timeout(),
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(siteUrl).host,
      key: INDEXNOW_KEY,
      keyLocation: `${siteUrl}/${INDEXNOW_KEY}.txt`,
      urlList: urls,
    }),
  });
  console.log(`IndexNow: ${response.status}.`);
}

function issueBody(post: BlogPost, text: SocialText, bluesky: string | null) {
  const links = composeLinks(text, post);
  const fence = (value: string) => `\`\`\`\n${value}\n\`\`\``;
  return [
    `**${post.title}** is live: ${postUrl(post)}`,
    "",
    "Tap a link to open the composer with the text filled in. Check the box when it is posted, then close the issue.",
    "",
    bluesky
      ? `- [x] Bluesky: posted by the job, ${bluesky}`
      : `- [ ] Bluesky: [compose](${links.bluesky})`,
    `- [ ] X: [compose](${links.x})`,
    `- [ ] Threads: [compose](${links.threads})`,
    "",
    "<details><summary>Text to copy</summary>",
    "",
    "Bluesky",
    fence(text.bluesky),
    "X",
    fence(text.x),
    "Threads",
    fence(text.threads),
    "</details>",
  ].join("\n");
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function emailHtml(
  post: BlogPost,
  text: SocialText,
  bluesky: string | null
): string {
  const links = composeLinks(text, post);
  const button = (label: string, href: string) =>
    `<a href="${escapeHtml(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:10px 16px;border-radius:8px;background:#18181b;color:#fff;text-decoration:none;font-weight:600">${label}</a>`;
  const block = (label: string, value: string) =>
    `<p style="margin:20px 0 6px;font-weight:600">${label}</p>` +
    `<pre style="margin:0;padding:12px;border-radius:8px;background:#f4f4f5;white-space:pre-wrap;font:14px/1.5 ui-monospace,monospace">${escapeHtml(value)}</pre>`;
  return [
    `<div style="font:16px/1.5 -apple-system,system-ui,sans-serif;color:#18181b;max-width:560px">`,
    `<p><a href="${postUrl(post)}">${escapeHtml(post.title)}</a> is live.</p>`,
    `<p>Tap a button to open the composer with the text filled in.</p>`,
    `<p>${button("Post on X", links.x)}${button("Post on Threads", links.threads)}${
      bluesky ? "" : button("Post on Bluesky", links.bluesky)
    }</p>`,
    bluesky
      ? `<p>Bluesky: the job posted it. <a href="${escapeHtml(bluesky)}">See the post</a>.</p>`
      : "",
    block("X", text.x),
    block("Threads", text.threads),
    bluesky ? "" : block("Bluesky", text.bluesky),
    `</div>`,
  ].join("\n");
}

// Send the share email with Resend. Returns false when it is not set up.
async function sendEmail(subject: string, html: string): Promise<boolean> {
  const key = env("RESEND_API_KEY");
  const to = env("BLOG_EMAIL_TO");
  const from = env("BLOG_EMAIL_FROM");
  if (!key || !to || !from) {
    return false;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: timeout(),
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "User-Agent": "blog-announce",
    },
    body: JSON.stringify({ from, to: [to], subject, html }),
  });
  if (!response.ok) {
    throw new Error(`Resend: ${response.status} ${await response.text()}`);
  }
  console.log("Sent the share email.");
  return true;
}

async function openIssue(title: string, body: string) {
  const token = env("GITHUB_TOKEN");
  const repo = env("GITHUB_REPOSITORY");
  if (!token || !repo) {
    console.log("No GITHUB_TOKEN or GITHUB_REPOSITORY: not opening an issue.");
    return;
  }
  const response = await fetch(`https://api.github.com/repos/${repo}/issues`, {
    method: "POST",
    signal: timeout(),
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "blog-announce",
    },
    body: JSON.stringify({ title, body, assignees: [repo.split("/")[0]] }),
  });
  if (!response.ok) {
    throw new Error(
      `GitHub issue: ${response.status} ${await response.text()}`
    );
  }
  const issue = (await response.json()) as { html_url: string };
  console.log(`Opened ${issue.html_url}.`);
}

// --- Main --------------------------------------------------------------

async function main() {
  const today = blogToday();
  const due = slugArg
    ? [getPost(slugArg)]
    : posts.filter((post) => isPostLive(post, today) && post.date === today);

  if (due.length === 0) {
    console.log(`No posts are due on ${today}.`);
    return;
  }
  for (const post of due) {
    if (!isPostLive(post, today)) {
      throw new Error(`"${post.slug}" is a draft or is dated after today.`);
    }
  }
  console.log(`Due: ${due.map((post) => post.slug).join(", ")}.`);

  if (dryRun) {
    for (const post of due) {
      const text = socialText(post);
      console.log(`\n--- ${post.slug} ---\n`);
      console.log(issueBody(post, text, null));
      if (args.includes("--html")) {
        console.log(emailHtml(post, text, null));
      }
    }
    return;
  }

  const live = await waitUntilLive(due);
  const late = due.filter((post) => !live.includes(post));
  for (const post of live) {
    const text = socialText(post);
    let bluesky: string | null = null;
    try {
      bluesky = await postToBluesky(post, text.bluesky);
    } catch (error) {
      console.error(`Bluesky failed: ${error}`);
    }
    await indexNow([postUrl(post)]).catch((error) =>
      console.error(`IndexNow failed: ${error}`)
    );
    // The email is the normal path. Without Resend, an issue (which GitHub
    // also emails) carries the same links.
    const sent = await sendEmail(
      `Share: ${post.title}`,
      emailHtml(post, text, bluesky)
    );
    if (!sent) {
      await openIssue(`Share: ${post.title}`, issueBody(post, text, bluesky));
    }
  }
  if (late.length > 0) {
    throw new Error(
      `Not live after ${WAIT_MS / 60_000} minutes: ${late.map((p) => p.slug).join(", ")}. ` +
        "Check the site, then run the workflow again with the slug."
    );
  }
}

if (import.meta.main) {
  await main();
}
