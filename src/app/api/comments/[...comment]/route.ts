import { commentsAdapter } from "@/lib/comments";
import { NextComment } from "@fuma-comment/server/next";

export const { GET, POST, PATCH, DELETE } = NextComment({
  role: "database",
  ...commentsAdapter,
});
