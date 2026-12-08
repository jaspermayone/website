"use client";

import { Comments } from "@fuma-comment/react";

interface PostCommentsProps {
  slug: string;
}

const signIn = () => {
  const back = encodeURIComponent(
    `${window.location.href.split("#")[0]}#comments`
  );
  window.location.href = `/api/comments/oauth/login?return=${back}`;
};

const PostComments = (props: PostCommentsProps) => {
  const { slug } = props;

  return (
    <section id="comments" className="mt-16 scroll-mt-8">
      <h2
        className="mb-4 text-2xl font-semibold text-zinc-900 dark:text-white"
        style={{ fontFamily: "var(--font-balgin)" }}
      >
        Comments
      </h2>
      <Comments
        page={slug}
        apiUrl="/api/comments"
        auth={{ type: "api", signIn }}
        className="text-base"
      />
      <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
        Comments are stored in GitHub Discussions. Sign in with GitHub to post.{" "}
        <a
          href={`/api/comments/oauth/logout?return=/blog/${slug}%23comments`}
          className="lnk"
        >
          Sign out
        </a>
      </p>
    </section>
  );
};

export default PostComments;
