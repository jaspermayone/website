import { getPost } from "@/lib/blog";
import { generatePostOGImage } from "@/lib/og-image";

const post = getPost("reap-worktrees");

export const alt = `${post.title} | Jasper Mayone`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return generatePostOGImage(post);
}
