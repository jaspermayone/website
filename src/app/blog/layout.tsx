import { ReactNode } from "react";

// The blog pages are static, and each is made again at most once an hour.
// A scheduled post (dated after the build) then goes live on its date with
// no new deploy: see isPostLive in src/lib/blog.ts.
export const revalidate = 3600;

export default function BlogLayout({ children }: { children: ReactNode }) {
  return children;
}
