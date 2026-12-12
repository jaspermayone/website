import FOOTER from "@/components/FOOTER";
import MENU from "@/components/MENU";
import { formatShortPostDate, postsByYear, publishedPosts } from "@/lib/blog";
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

            <div className="space-y-10">
              {postsByYear().map(([year, yearPosts]) => (
                <section key={year} aria-labelledby={`year-${year}`}>
                  <h2
                    id={`year-${year}`}
                    className="mb-2 font-mono text-sm text-zinc-400 dark:text-zinc-500"
                  >
                    {year}
                  </h2>
                  <ul>
                    {yearPosts.map((post) => (
                      <li key={post.slug}>
                        <h3>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="group -mx-3 flex items-baseline gap-4 rounded-lg px-3 py-2 transition-colors hover:bg-zinc-100 sm:gap-6 dark:hover:bg-zinc-800/60"
                          >
                            <time
                              dateTime={post.date}
                              className="w-14 shrink-0 font-mono text-sm text-zinc-500 tabular-nums dark:text-zinc-400"
                            >
                              {formatShortPostDate(post)}
                            </time>
                            <span className="text-lg text-zinc-900 decoration-wavy underline-offset-4 group-hover:text-[#56ba8e] group-hover:underline dark:text-zinc-100">
                              {post.title}
                            </span>
                          </Link>
                        </h3>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </main>
        <FOOTER />
      </div>
    </>
  );
}
