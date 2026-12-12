import { buildBlogFeed } from "@/lib/blog-feed";

export const dynamic = "force-static";

export async function GET() {
  return new Response((await buildBlogFeed()).rss2(), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
