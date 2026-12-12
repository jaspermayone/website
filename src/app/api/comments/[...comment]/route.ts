import { publishedPosts } from "@/lib/blog";
import { commentsAdapter } from "@/lib/comments";
import { NextComment } from "@fuma-comment/server/next";
import { NextResponse } from "next/server";

const handlers = NextComment({
  role: "database",
  ...commentsAdapter,
});

type Handler = typeof handlers.GET;

// Every fuma-comment route starts with /api/comments/<page>. Only live posts
// may have a thread. Without this check, any signed-in reader could make the
// server token open a discussion for any page name. The list is made for
// each request, because a scheduled post goes live while the server runs.
const isLivePostSlug = (slug: string) =>
  publishedPosts().some((post) => post.slug === slug);

function onlyPosts(handler: Handler): Handler {
  return async (request, context) => {
    const segment = new URL(request.url).pathname.split("/")[3] ?? "";
    let page: string;
    try {
      page = decodeURIComponent(segment);
    } catch {
      page = "";
    }
    if (!isLivePostSlug(page)) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }
    return handler(request, context);
  };
}

export const GET = onlyPosts(handlers.GET);
export const POST = onlyPosts(handlers.POST);
export const PATCH = onlyPosts(handlers.PATCH);
export const DELETE = onlyPosts(handlers.DELETE);
