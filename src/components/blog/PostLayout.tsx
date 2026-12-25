import FOOTER from "@/components/FOOTER";
import MENU from "@/components/MENU";
import PostComments from "@/components/blog/PostComments";
import { commentsEnabled } from "@/lib/comments";
import { formatPostDate, getPost, isPostLive, postDate } from "@/lib/blog";
import { siteUrl } from "@/lib/defs";
import { safeJsonLd } from "@/lib/jsonld";
import { link, muted, rule, soft } from "@/lib/styles";
import { Link } from "next-view-transitions";
import Script from "next/script";
import { ReactNode } from "react";

interface PostLayoutProps {
  slug: string;
  children: ReactNode;
}

// Styles for the body of a post. The typography plugin is off, so the
// rules for plain elements are here.
const bodyStyles = [
  "text-lg leading-relaxed",
  soft,
  "[&_p]:mb-6",
  "[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl",
  "[&_h2]:text-zinc-900 dark:[&_h2]:text-white",
  "[&_b]:font-normal [&_strong]:font-normal",
  "[&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-2",
  "[&_code]:rounded [&_code]:bg-zinc-100 [&_code]:px-1.5 [&_code]:py-0.5",
  "[&_code]:text-base dark:[&_code]:bg-zinc-800",
].join(" ");

const PostLayout = (props: PostLayoutProps) => {
  const { slug, children } = props;
  const post = getPost(slug);
  const url = `${siteUrl}/blog/${post.slug}`;

  const postSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#post`,
    url,
    headline: post.title,
    description: post.description,
    datePublished: postDate(post).toISOString(),
    keywords: post.tags,
    author: { "@id": `${siteUrl}/#person` },
    isPartOf: { "@id": `${siteUrl}/#website` },
  };

  return (
    <>
      <Script
        id={`post-schema-${post.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(postSchema) }}
      />
      <div className="flex min-h-screen flex-col">
        <MENU pageFirstWord="Blog" showTitle={false} />
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 sm:px-8">
          <article className="mx-auto max-w-[44rem] py-10 text-zinc-900 dark:text-zinc-100">
            <header className="mb-10">
              <p className={`mb-3 text-sm ${muted}`}>
                <Link href="/blog" className={link}>
                  /blog
                </Link>{" "}
                · <time dateTime={post.date}>{formatPostDate(post)}</time>
              </p>
              <h1 className="text-[clamp(2rem,5vw,3rem)] leading-[1.05] tracking-[-0.02em] text-balance">
                {post.title}
              </h1>
            </header>

            <div className={bodyStyles}>{children}</div>

            {commentsEnabled && isPostLive(post) && (
              <PostComments slug={post.slug} />
            )}

            <footer className={`mt-16 border-t pt-6 ${rule}`}>
              {post.tags && post.tags.length > 0 && (
                <ul
                  className={`mb-6 flex flex-wrap gap-x-4 gap-y-1 text-sm ${muted}`}
                  aria-label="Tags"
                >
                  {post.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}
              <p className={soft}>
                <Link href="/blog" className={link}>
                  All posts
                </Link>{" "}
                ·{" "}
                <a href="/blog/feed.xml" className={link}>
                  Feed
                </a>{" "}
                ·{" "}
                <a href="/blog/rss.xml" className={link}>
                  RSS
                </a>
              </p>
            </footer>
          </article>
        </main>
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
          <FOOTER />
        </div>
      </div>
    </>
  );
};

export default PostLayout;
