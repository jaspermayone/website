import { postDate, publishedPosts } from "@/lib/blog";
import { postContent } from "@/lib/blog-content";
import { posts, primaryEmail, siteUrl } from "@/lib/defs";
import { Feed } from "feed";
import { createElement } from "react";

// A scheduled post is not in the feeds at build time, so the check in
// renderPostHtml would fail only on its date, when the hourly rebuild of
// the feeds tries it. Check every post that is not a draft at build time.
for (const post of posts) {
  if (!post.draft && !postContent[post.slug]) {
    throw new Error(
      `No content for the blog post "${post.slug}" in blog-content.ts`
    );
  }
}

export const blogAtomUrl = `${siteUrl}/blog/feed.xml`;
export const blogRssUrl = `${siteUrl}/blog/rss.xml`;

// The full HTML of a post, for content:encoded (RSS) and content (Atom).
// DEV and other importers take the post body from this field.
export async function renderPostHtml(slug: string): Promise<string> {
  const Content = postContent[slug];
  if (!Content) {
    throw new Error(
      `No content for the blog post "${slug}" in blog-content.ts`
    );
  }
  const { renderToStaticMarkup } = await import("react-dom/server");
  return renderToStaticMarkup(createElement(Content, { feed: true }));
}

// The feed for the blog only. Each item has the real date of its post, so
// a feed reader shows a post one time.
export async function buildBlogFeed(): Promise<Feed> {
  const posts = publishedPosts();
  const author = {
    name: "Jasper Mayone",
    email: primaryEmail,
    link: siteUrl,
  };

  const feed = new Feed({
    title: "Jasper Mayone - Blog",
    description: "Short posts about things I build, break, and figure out.",
    id: `${siteUrl}/blog`,
    link: `${siteUrl}/blog`,
    language: "en",
    image: `${siteUrl}/images/jmlite-min.webp`,
    favicon: `${siteUrl}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}, Jasper Mayone`,
    // The newest post sets the date, so the feed changes only with a new post.
    updated: posts.length > 0 ? postDate(posts[0]) : new Date(0),
    feedLinks: {
      atom: blogAtomUrl,
      rss: blogRssUrl,
    },
    author,
  });

  for (const post of posts) {
    const url = `${siteUrl}/blog/${post.slug}`;
    feed.addItem({
      title: post.title,
      id: url,
      link: url,
      description: post.description,
      content: await renderPostHtml(post.slug),
      author: [author],
      date: postDate(post),
      category: post.tags?.map((tag) => ({ name: tag })),
    });
  }

  return feed;
}
