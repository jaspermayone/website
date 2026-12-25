import PostLayout from "@/components/blog/PostLayout";
import { postMetadata } from "@/lib/blog";
import FindTheLinkContent from "./content";

const slug = "find-the-link";

// A function, not a constant, so the hourly rebuild of the page checks
// again if the post is live (a scheduled post is noindex until its date).
export function generateMetadata() {
  return postMetadata(slug);
}

export default function FindTheLink() {
  return (
    <PostLayout slug={slug}>
      <FindTheLinkContent />
    </PostLayout>
  );
}
