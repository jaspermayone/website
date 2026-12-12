import PostLayout from "@/components/blog/PostLayout";
import { postMetadata } from "@/lib/blog";
import FindTheLinkContent from "./content";

const slug = "find-the-link";

export const metadata = postMetadata(slug);

export default function FindTheLink() {
  return (
    <PostLayout slug={slug}>
      <FindTheLinkContent />
    </PostLayout>
  );
}
