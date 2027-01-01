import PostLayout from "@/components/blog/PostLayout";
import { postMetadata } from "@/lib/blog";
import ReapWorktreesContent from "./content";

const slug = "reap-worktrees";

// A function, not a constant, so the hourly rebuild of the page checks
// again if the post is live (a scheduled post is noindex until its date).
export function generateMetadata() {
  return postMetadata(slug);
}

export default function Page() {
  return (
    <PostLayout slug={slug}>
      <ReapWorktreesContent />
    </PostLayout>
  );
}
