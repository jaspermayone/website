import { posts, siteUrl } from "@/lib/defs";
import { BlogPost } from "@/lib/types";
import { Metadata } from "next";

// Scheduled posts go live on their date in this time zone.
export const blogTimeZone = "America/New_York";

// Today as YYYY-MM-DD in the blog's time zone. The site is static, so this
// is the day of the build: a daily rebuild puts scheduled posts live (see
// .github/workflows/blog-scheduled.yml).
export function blogToday(now: Date = new Date()): string {
  return now.toLocaleDateString("en-CA", { timeZone: blogTimeZone });
}

// A post is live when it is not a draft and its date is today or earlier.
// A post with a later date is scheduled: like a draft, it has a page but is
// not in the index or the feeds.
export function isPostLive(post: BlogPost, today: string = blogToday()) {
  return !post.draft && post.date <= today;
}

// Live posts, newest first.
export function publishedPosts(): BlogPost[] {
  const today = blogToday();
  return posts
    .filter((post) => isPostLive(post, today))
    .toSorted((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): BlogPost {
  const post = posts.find((item) => item.slug === slug);
  if (!post) {
    throw new Error(`No blog post with the slug "${slug}" in defs.ts`);
  }
  return post;
}

// Noon UTC keeps the calendar day the same in every time zone.
export function postDate(post: BlogPost): Date {
  return new Date(`${post.date}T12:00:00Z`);
}

export function formatPostDate(post: BlogPost): string {
  return postDate(post).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

// The short date for a row in the blog index, which groups posts by year.
export function formatShortPostDate(post: BlogPost): string {
  return postDate(post).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

// Published posts grouped by year, newest year first.
export function postsByYear(): [string, BlogPost[]][] {
  const groups = new Map<string, BlogPost[]>();
  for (const post of publishedPosts()) {
    const year = post.date.slice(0, 4);
    groups.set(year, [...(groups.get(year) ?? []), post]);
  }
  return [...groups.entries()];
}

export function postMetadata(slug: string): Metadata {
  const post = getPost(slug);
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: url,
      types: {
        "application/atom+xml": `${siteUrl}/blog/feed.xml`,
        "application/rss+xml": `${siteUrl}/blog/rss.xml`,
      },
    },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: postDate(post).toISOString(),
      authors: ["Jasper Mayone"],
      tags: post.tags,
    },
    // Keep drafts and scheduled posts out of search until they are live.
    ...(isPostLive(post) ? {} : { robots: { index: false, follow: false } }),
  };
}
