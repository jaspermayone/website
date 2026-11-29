import { postDate, publishedPosts } from "@/lib/blog";
import { primaryEmail, siteUrl } from "@/lib/defs";
import { Feed } from "feed";

export const blogAtomUrl = `${siteUrl}/blog/feed.xml`;
export const blogRssUrl = `${siteUrl}/blog/rss.xml`;

// The feed for the blog only. Each item has the real date of its post, so
// a feed reader shows a post one time.
export function buildBlogFeed(): Feed {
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
    image: `${siteUrl}/images/jmdark-min.webp`,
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

  posts.forEach((post) => {
    const url = `${siteUrl}/blog/${post.slug}`;
    feed.addItem({
      title: post.title,
      id: url,
      link: url,
      description: post.description,
      author: [author],
      date: postDate(post),
      category: post.tags?.map((tag) => ({ name: tag })),
    });
  });

  return feed;
}
