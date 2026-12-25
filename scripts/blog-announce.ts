#!/usr/bin/env bun
/**
 * Announce the posts that go live today.
 *
 * A post with a later date goes live on its date: the blog pages and feeds
 * are made again at most once an hour (see src/app/blog/layout.tsx). The
 * blog-scheduled workflow runs this script each morning. For each post
 * dated today, it:
 *
 *   1. waits until the post is in the live blog feed and its page is no
 *      longer noindex,
 *   2. tells IndexNow about the new URL,
 *   3. emails you (over SMTP) ready text and one-tap compose links for
 *      Bluesky, X and Threads. Without SMTP, or when the send fails, it
 *      opens a GitHub issue with the same links.
 *
 * Usage:
 *   bun run scripts/blog-announce.ts [--slug <slug>] [--dry-run] [--html]
 *
 * --slug announces one live post, whatever its date (to run a missed day
 * again). --dry-run prints the text and changes nothing, and --html adds the
 * email HTML to it.
 *
 * Env: SMTP_USER, SMTP_PASSWORD, BLOG_EMAIL_TO, GITHUB_TOKEN,
 * GITHUB_REPOSITORY.
 */

import { createTransport } from "nodemailer";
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
  bluesky: string;
  x: string;
  threads: string;
}

// The text for each network, with the link at the end. Each network
// counts the link differently against its limit.
export function socialText(post: BlogPost): SocialText {
  const base = socialBase(post);
  const url = postUrl(post);
  return {
    // Bluesky allows 300 graphemes and counts the whole URL.
    bluesky: `${clip(base, 300 - url.length - 2)}\n\n${url}`,
    // X counts each link as 23 characters, out of 280.
    x: `${clip(base, 280 - 23 - 2)}\n\n${url}`,
    threads: `${clip(base, 500 - url.length - 2)}\n\n${url}`,
  };
}

// encodeURIComponent leaves ( ) ! ' * as they are. Encode them too, so a
// link stays whole inside Markdown and HTML.
const encode = (value: string) =>
  encodeURIComponent(value).replace(
    /[()!'*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`
  );

export function composeLinks(text: SocialText) {
  return {
    bluesky: `https://bsky.app/intent/compose?text=${encode(text.bluesky)}`,
    x: `https://x.com/intent/post?text=${encode(text.x)}`,
    threads: `https://www.threads.com/intent/post?text=${encode(text.threads)}`,
  };
}

// --- Wait until live ---------------------------------------------------

const fetchText = async (url: string) => {
  const response = await fetch(url, {
    signal: timeout(),
    headers: { "Cache-Control": "no-cache" },
  });
  return response.ok ? response.text() : "";
};

// A post is live when the feed has its entry and its page is not noindex.
// Each page has its own hourly cache, so the request here also starts the
// rebuild of a page that is still old.
async function isLiveNow(post: BlogPost, feed: string): Promise<boolean> {
  if (!feed.includes(`<id>${postUrl(post)}</id>`)) {
    return false;
  }
  const page = await fetchText(postUrl(post)).catch(() => "");
  return page !== "" && !/<meta name="robots" content="noindex/.test(page);
}

// Wait until each post is live. Returns the posts that are.
async function waitUntilLive(due: BlogPost[]): Promise<BlogPost[]> {
  const deadline = Date.now() + WAIT_MS;
  for (;;) {
    const feed = await fetchText(FEED_URL).catch(() => "");
    const live: BlogPost[] = [];
    for (const post of due) {
      if (await isLiveNow(post, feed)) {
        live.push(post);
      }
    }
    if (live.length === due.length || Date.now() > deadline) {
      return live;
    }
    console.log(`Waiting for the site (${live.length}/${due.length} live)...`);
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
  }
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

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function emailHtml(post: BlogPost, text: SocialText): string {
  const links = composeLinks(text);
  const button = (label: string, href: string) =>
    `<a href="${escapeHtml(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:10px 16px;border-radius:8px;background:#18181b;color:#fff;text-decoration:none;font-weight:600">${label}</a>`;
  const block = (label: string, value: string) =>
    `<p style="margin:20px 0 6px;font-weight:600">${label}</p>` +
    `<pre style="margin:0;padding:12px;border-radius:8px;background:#f4f4f5;white-space:pre-wrap;font:14px/1.5 ui-monospace,monospace">${escapeHtml(value)}</pre>`;
  return [
    `<div style="font:16px/1.5 -apple-system,system-ui,sans-serif;color:#18181b;max-width:560px">`,
    `<p><a href="${postUrl(post)}">${escapeHtml(post.title)}</a> is live.</p>`,
    `<p>Tap a button to open the composer with the text filled in.</p>`,
    `<p>${button("Post on Bluesky", links.bluesky)}${button("Post on X", links.x)}${button("Post on Threads", links.threads)}</p>`,
    block("Bluesky", text.bluesky),
    block("X", text.x),
    block("Threads", text.threads),
    `</div>`,
  ].join("\n");
}

export function issueBody(post: BlogPost, text: SocialText) {
  const links = composeLinks(text);
  const fence = (value: string) => `\`\`\`\n${value}\n\`\`\``;
  return [
    `**${post.title}** is live: ${postUrl(post)}`,
    "",
    "Tap a link to open the composer with the text filled in. Check the box when it is posted, then close the issue.",
    "",
    `- [ ] Bluesky: [compose](${links.bluesky})`,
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

// Send the share email over SMTP (Gmail, as the automate account).
// Returns false when it is not set up.
async function sendEmail(subject: string, html: string): Promise<boolean> {
  const user = env("SMTP_USER");
  // Google shows an app password in groups with spaces. Drop them.
  const pass = env("SMTP_PASSWORD")?.replace(/\s+/g, "");
  const to = env("BLOG_EMAIL_TO");
  if (!user || !pass || !to) {
    console.log("SMTP is not set up: not sending an email.");
    return false;
  }
  const transport = createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    requireTLS: true,
    auth: { user, pass },
    connectionTimeout: 30_000,
    socketTimeout: 30_000,
  });
  await transport.sendMail({
    from: { name: "Blog bot", address: user },
    to,
    subject,
    html,
  });
  console.log("Sent the share email.");
  return true;
}

async function openIssue(title: string, body: string) {
  const token = env("GITHUB_TOKEN");
  const repo = env("GITHUB_REPOSITORY");
  if (!token || !repo) {
    throw new Error("No GITHUB_TOKEN or GITHUB_REPOSITORY for the issue.");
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

// Tell you about one post: by email, or by an issue when the email cannot
// go. Returns the errors, so one post does not stop the others.
async function announce(post: BlogPost): Promise<string[]> {
  const errors: string[] = [];
  const text = socialText(post);
  const subject = `Share: ${post.title}`;
  await indexNow([postUrl(post)]).catch((error) =>
    console.error(`IndexNow failed: ${error}`)
  );
  let sent = false;
  try {
    sent = await sendEmail(subject, emailHtml(post, text));
  } catch (error) {
    errors.push(`${post.slug}: ${error}`);
  }
  if (!sent) {
    try {
      await openIssue(subject, issueBody(post, text));
    } catch (error) {
      errors.push(`${post.slug}: ${error}`);
    }
  }
  return errors;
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
      console.log(issueBody(post, text));
      if (args.includes("--html")) {
        console.log(emailHtml(post, text));
      }
    }
    return;
  }

  const live = await waitUntilLive(due);
  const errors: string[] = [];
  for (const post of live) {
    errors.push(...(await announce(post)));
  }
  for (const post of due.filter((item) => !live.includes(item))) {
    errors.push(
      `${post.slug}: not live after ${WAIT_MS / 60_000} minutes. ` +
        "Check the site, then run the workflow again with the slug."
    );
  }
  if (errors.length > 0) {
    throw new Error(errors.join("\n"));
  }
}

if (import.meta.main) {
  await main();
}
