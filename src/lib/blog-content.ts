import FindTheLinkContent from "@/app/blog/find-the-link/content";
import PhialContent from "@/app/blog/phial/content";
import GitPatchesContent from "@/app/blog/git-patches/content";
import { PostContentProps } from "@/lib/types";
import { ComponentType } from "react";
import ReapWorktreesContent from "@/app/blog/reap-worktrees/content";

// The body component of each post, by slug. The blog feeds render these to
// put the full text of each post in the feed.
export const postContent: Record<string, ComponentType<PostContentProps>> = {
  "reap-worktrees": ReapWorktreesContent,
  "find-the-link": FindTheLinkContent,
  "git-patches": GitPatchesContent,
  phial: PhialContent,
};
