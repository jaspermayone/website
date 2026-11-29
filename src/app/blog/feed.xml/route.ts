import { buildBlogFeed } from "@/lib/blog-feed";

export const dynamic = "force-static";

export async function GET() {
  return new Response(buildBlogFeed().atom1(), {
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
    },
  });
}
