import FOOTER from "@/components/FOOTER";
import MENU from "@/components/MENU";
import { formatPostDate, publishedPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/defs";
import { safeJsonLd } from "@/lib/jsonld";
import { Metadata } from "next";
import { Link } from "next-view-transitions";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Blog",
  description: "Short posts about things I build, break, and figure out.",
  alternates: {
    canonical: "https://jaspermayone.com/blog",
    types: {
      "application/atom+xml": "https://jaspermayone.com/blog/feed.xml",
      "application/rss+xml": "https://jaspermayone.com/blog/rss.xml",
    },
  },
};

export default function Blog() {
  const posts = publishedPosts();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteUrl}/blog#blog`,
    url: `${siteUrl}/blog`,
    name: "Blog - Jasper Mayone",
    author: { "@id": `${siteUrl}/#person` },
    isPartOf: { "@id": `${siteUrl}/#website` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${siteUrl}/blog/${post.slug}`,
      datePublished: post.date,
    })),
  };

  return (
    <>
      <Script
        id="blog-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(blogSchema) }}
      />
      <div className="flex min-h-screen flex-col">
        <MENU pageFirstWord="Blog" />
        <main className="flex-1">
          <div className="mx-auto max-w-3xl px-6 py-12">
            <div className="mb-12">
              <h1
                className="mb-4 text-4xl font-semibold text-zinc-900 dark:text-white"
                style={{ fontFamily: "var(--font-balgin)" }}
              >
                Blog
              </h1>
              <p className="text-lg text-zinc-600 dark:text-zinc-300">
                Short posts about things I build, break, and figure out. There
                is a{" "}
                <a href="/blog/feed.xml" className="lnk">
                  feed
                </a>{" "}
                too (or{" "}
                <a href="/blog/rss.xml" className="lnk">
                  RSS
                </a>
                ).
              </p>
            </div>

            <ul className="space-y-8">
              {posts.map((post) => (
                <li key={post.slug}>
                  <time
                    dateTime={post.date}
                    className="font-mono text-sm text-zinc-500 dark:text-zinc-400"
                  >
                    {formatPostDate(post)}
                  </time>
                  <h2
                    className="mt-1 text-2xl font-semibold"
                    style={{ fontFamily: "var(--font-balgin)" }}
                  >
                    <Link href={`/blog/${post.slug}`} className="lnk">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {post.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </main>
        <FOOTER />
      </div>
    </>
  );
}
