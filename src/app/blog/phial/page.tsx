import PostLayout from "@/components/blog/PostLayout";
import { postMetadata } from "@/lib/blog";
import PhialContent from "./content";

const slug = "phial";

export const metadata = postMetadata(slug);

export default function Phial() {
  return (
    <PostLayout slug={slug}>
      <PhialContent />
    </PostLayout>
  );
}
