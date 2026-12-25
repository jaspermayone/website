#!/usr/bin/env bun
/**
 * Make the files for a new blog post.
 *
 * It writes src/app/blog/<slug>/ (page.tsx, content.tsx and
 * opengraph-image.tsx), adds the body to src/lib/blog-content.ts and adds
 * an entry to the `posts` array in src/lib/defs.ts. Then you write the body
 * in content.tsx and the title and description in defs.ts.
 *
 * Give a date after today to schedule the post. It goes live on that date
 * (America/New_York) with the daily blog-scheduled workflow.
 *
 * Usage:
 *   bun run new-post <slug> [YYYY-MM-DD] [--draft]
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const args = process.argv.slice(2);
const draft = args.includes("--draft");
const [slug, date] = args.filter((arg) => !arg.startsWith("--"));

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

// A slug starts with a letter, because it also makes the component name.
if (!slug || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(slug)) {
  fail("Usage: bun run new-post <slug> [YYYY-MM-DD] [--draft]");
}
const postDate =
  date ??
  new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
// The date must exist: 2026-02-31 fails, because it turns into March 3.
const parsed = new Date(`${postDate}T12:00:00Z`);
if (
  !/^\d{4}-\d{2}-\d{2}$/.test(postDate) ||
  isNaN(parsed.getTime()) ||
  parsed.toISOString().slice(0, 10) !== postDate
) {
  fail(`"${postDate}" is not a date in the form YYYY-MM-DD.`);
}

const dir = join(root, "src/app/blog", slug);
if (existsSync(dir)) {
  fail(`src/app/blog/${slug} already exists.`);
}

// Check both files before the first write, so a failure changes nothing.
const contentPath = join(root, "src/lib/blog-content.ts");
const defsPath = join(root, "src/lib/defs.ts");
const contentMarker = /(export const postContent[^{]*\{\n)/;
const defsMarker = "export const posts: BlogPost[] = [\n";
let content = readFileSync(contentPath, "utf8");
const defs = readFileSync(defsPath, "utf8");
if (!contentMarker.test(content)) {
  fail("Could not find postContent in src/lib/blog-content.ts.");
}
if (!defs.includes(defsMarker)) {
  fail("Could not find the posts array in src/lib/defs.ts.");
}
if (defs.includes(`slug: "${slug}",`)) {
  fail(`A post with the slug "${slug}" is already in src/lib/defs.ts.`);
}

// PascalCase name for the body component, for example FindTheLinkContent.
const name =
  slug
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("") + "Content";

mkdirSync(dir, { recursive: true });

writeFileSync(
  join(dir, "page.tsx"),
  `import PostLayout from "@/components/blog/PostLayout";
import { postMetadata } from "@/lib/blog";
import ${name} from "./content";

const slug = "${slug}";

// A function, not a constant, so the hourly rebuild of the page checks
// again if the post is live (a scheduled post is noindex until its date).
export function generateMetadata() {
  return postMetadata(slug);
}

export default function Page() {
  return (
    <PostLayout slug={slug}>
      <${name} />
    </PostLayout>
  );
}
`
);

writeFileSync(
  join(dir, "content.tsx"),
  `import { PostContentProps } from "@/lib/types";

// The body of the post. The page and the blog feeds both render it. With
// \`feed\`, it renders plain HTML that feed readers and DEV can import. Pass
// \`feed\` to Figure, ResultBlock and PostLink.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function ${name}({ feed = false }: PostContentProps) {
  return (
    <>
      <p>TODO: write the post.</p>
    </>
  );
}
`
);

writeFileSync(
  join(dir, "opengraph-image.tsx"),
  `import { getPost } from "@/lib/blog";
import { generatePostOGImage } from "@/lib/og-image";

const post = getPost("${slug}");

export const alt = \`\${post.title} | Jasper Mayone\`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return generatePostOGImage(post);
}
`
);

// Register the body for the feeds.
const lastImport = content.lastIndexOf("\nimport ");
const importEnd = content.indexOf("\n", lastImport + 1);
content =
  content.slice(0, importEnd + 1) +
  `import ${name} from "@/app/blog/${slug}/content";\n` +
  content.slice(importEnd + 1);
content = content.replace(contentMarker, `$1  "${slug}": ${name},\n`);
writeFileSync(contentPath, content);

// Add the entry to the posts array.
const entry = `  {
    slug: "${slug}",
    title: "TODO",
    description: "TODO",
    date: "${postDate}",
    tags: [],${draft ? "\n    draft: true," : ""}
    // social: "The text for Bluesky, X and Threads (default: title + description)",
  },
`;
writeFileSync(defsPath, defs.replace(defsMarker, defsMarker + entry));

console.log(
  `Made src/app/blog/${slug}/ for ${postDate}${draft ? " (draft)" : ""}.`
);
console.log("Next: set the title and description in src/lib/defs.ts and");
console.log(`write the body in src/app/blog/${slug}/content.tsx.`);
