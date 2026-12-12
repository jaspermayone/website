#!/usr/bin/env bun
/**
 * Finish the drafts that DEV imports from the blog feed.
 *
 * DEV imports each feed post as a draft, and its importer cannot set a cover
 * image. This script finds the drafts whose canonical URL is a post on this
 * site and have no cover image, adds the post's OG image as `cover_image`
 * and publishes them. A draft with a cover image is left alone, so a post
 * that you unpublish on DEV stays unpublished.
 *
 * Usage:
 *   DEV_API_KEY=... bun run scripts/devto-publish.ts [--dry-run]
 *
 * Docs: https://developers.forem.com/api/v1
 */

const BLOG_PREFIX = "https://jaspermayone.com/blog/";
const API = "https://dev.to/api";

interface DevArticle {
  id: number;
  title: string;
  canonical_url: string | null;
  body_markdown?: string;
}

const apiKey = process.env.DEV_API_KEY;
const dryRun = process.argv.includes("--dry-run");

// Each request gives up after 30 seconds, so a hung server fails the run
// fast and does not hold the job until its timeout.
const timeout = () => AbortSignal.timeout(30_000);

const headers = {
  "api-key": apiKey ?? "",
  Accept: "application/vnd.forem.api-v1+json",
  "Content-Type": "application/json",
  "User-Agent": "blog-devto-publish",
};

// The front matter block, with Windows line endings and a BOM removed.
function splitFrontMatter(markdown: string) {
  const text = markdown.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) {
    return null;
  }
  return { lines: match[1].split("\n"), rest: text.slice(match[0].length) };
}

// A draft is the importer's when it has no cover image. The job adds one, so
// a post that it published and you unpublished later is left alone.
export function isImportedDraft(markdown: string): boolean {
  const front = splitFrontMatter(markdown);
  return (
    front !== null &&
    !front.lines.some((line) => /^cover_image:\s*\S/.test(line))
  );
}

// Set `published: true` and add `cover_image` in the front matter. The front
// matter wins over the API fields on DEV, so the change goes there.
export function finishFrontMatter(markdown: string, coverUrl: string): string {
  const front = splitFrontMatter(markdown);
  if (!front) {
    throw new Error("The article has no front matter");
  }
  const lines = front.lines.filter(
    (line) => !/^(published|cover_image):/.test(line)
  );
  lines.push("published: true", `cover_image: ${coverUrl}`);
  return `---\n${lines.join("\n")}\n---${front.rest}`;
}

class SkipError extends Error {}

// The og:image of the live post. Its URL has a hash, so DEV fetches the image
// again when the image changes. A post that is gone is a skip, not a failure,
// so an old draft does not fail every run.
async function ogImage(postUrl: string): Promise<string> {
  const response = await fetch(postUrl, { signal: timeout() });
  if (response.status === 404 || response.status === 410) {
    throw new SkipError(`${postUrl} returned ${response.status}`);
  }
  if (!response.ok) {
    throw new Error(`${postUrl} returned ${response.status}`);
  }
  const html = await response.text();
  const match = html.match(/<meta property="og:image" content="([^"]+)"/);
  if (!match) {
    throw new Error(`${postUrl} has no og:image`);
  }
  return match[1].replaceAll("&amp;", "&");
}

// Every unpublished article, one page at a time.
async function listUnpublished(): Promise<DevArticle[]> {
  const perPage = 100;
  const articles: DevArticle[] = [];
  for (let page = 1; ; page += 1) {
    const response = await fetch(
      `${API}/articles/me/unpublished?per_page=${perPage}&page=${page}`,
      { headers, signal: timeout() }
    );
    if (!response.ok) {
      throw new Error(`Listing drafts failed: ${response.status}`);
    }
    const batch = (await response.json()) as DevArticle[];
    articles.push(...batch);
    if (batch.length < perPage) {
      return articles;
    }
  }
}

async function main() {
  if (!apiKey) {
    console.error("DEV_API_KEY is not set.");
    process.exit(1);
  }

  const blogDrafts = (await listUnpublished()).filter((article) =>
    article.canonical_url?.startsWith(BLOG_PREFIX)
  );
  // A draft with no body or no front matter is skipped loudly, so a change in
  // the API cannot make the job pass while it does nothing.
  for (const article of blogDrafts) {
    if (!article.body_markdown || !splitFrontMatter(article.body_markdown)) {
      console.warn(`::warning::Skipped "${article.title}": no front matter`);
    }
  }
  const drafts = blogDrafts.filter(
    (article) => article.body_markdown && isImportedDraft(article.body_markdown)
  );

  if (drafts.length === 0) {
    console.log("No imported drafts to publish.");
    return;
  }

  let failed = 0;
  for (const draft of drafts) {
    try {
      const cover = await ogImage(draft.canonical_url!);
      const body = finishFrontMatter(draft.body_markdown!, cover);
      if (dryRun) {
        console.log(`Would publish "${draft.title}" with ${cover}`);
        continue;
      }
      const update = await fetch(`${API}/articles/${draft.id}`, {
        method: "PUT",
        headers,
        signal: timeout(),
        body: JSON.stringify({ article: { body_markdown: body } }),
      });
      if (!update.ok) {
        throw new Error(
          `Update returned ${update.status}: ${await update.text()}`
        );
      }
      // The job skips a draft with a cover next time, so a draft that DEV
      // saved but did not publish must fail now, or nobody would see it.
      const saved = (await update.json()) as { published?: boolean };
      if (saved.published !== true) {
        throw new Error("DEV saved the cover but did not publish the post");
      }
      console.log(`Published "${draft.title}" with ${cover}`);
    } catch (error) {
      const message = `"${draft.title}": ${(error as Error).message}`;
      if (error instanceof SkipError) {
        console.warn(`::warning::Skipped ${message}`);
      } else {
        failed += 1;
        console.error(`Failed ${message}`);
      }
    }
  }

  if (failed > 0) {
    process.exit(1);
  }
}

if (import.meta.main) {
  await main();
}
