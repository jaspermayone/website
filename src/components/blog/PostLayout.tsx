import FOOTER from "@/components/FOOTER";
import MENU from "@/components/MENU";
import PostComments from "@/components/blog/PostComments";
import { commentsEnabled } from "@/lib/comments";
import { formatPostDate, getPost, isPostLive, postDate } from "@/lib/blog";
import { siteUrl } from "@/lib/defs";
import { safeJsonLd } from "@/lib/jsonld";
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
  "text-lg leading-relaxed text-zinc-700 dark:text-zinc-300",
  "[&_p]:mb-6",
  "[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold",
  "[&_h2]:text-zinc-900 dark:[&_h2]:text-white",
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
        <MENU pageFirstWord="Blog" />
        <main className="flex-1">
          <article className="mx-auto max-w-3xl px-6 py-12">
            <header className="mb-10">
              <p
                className="mb-3 text-sm text-zinc-500 dark:text-zinc-400"
                style={{ fontFamily: "var(--font-balgin)" }}
              >
                <Link href="/blog" className="lnk">
                  /blog
                </Link>{" "}
                · <time dateTime={post.date}>{formatPostDate(post)}</time>
              </p>
              <h1
                className="text-4xl font-semibold text-balance text-zinc-900 dark:text-white"
                style={{ fontFamily: "var(--font-balgin)" }}
              >
                {post.title}
              </h1>
            </header>

            <div className={bodyStyles}>{children}</div>

            {commentsEnabled && isPostLive(post) && (
              <PostComments slug={post.slug} />
            )}

            <footer className="mt-16 border-t border-dashed border-zinc-300 pt-6 dark:border-zinc-700">
              {post.tags && post.tags.length > 0 && (
                <ul
                  className="mb-6 flex flex-wrap gap-2"
                  aria-label="Tags"
                  style={{ fontFamily: "var(--font-balgin)" }}
                >
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-base text-zinc-600 dark:text-zinc-300">
                <Link href="/blog" className="lnk">
                  All posts
                </Link>{" "}
                ·{" "}
                <a href="/blog/feed.xml" className="lnk">
                  Feed
                </a>{" "}
                ·{" "}
                <a href="/blog/rss.xml" className="lnk">
                  RSS
                </a>
              </p>
            </footer>
          </article>
        </main>
        <FOOTER />
      </div>
    </>
  );
};

export default PostLayout;
