import { buildBlogFeed } from "@/lib/blog-feed";

export const dynamic = "force-static";
// Rebuild at most each hour, so a scheduled post shows up on its date.
export const revalidate = 3600;

export async function GET() {
  return new Response((await buildBlogFeed()).atom1(), {
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
    },
  });
}
