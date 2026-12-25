import PageShell from "@/components/PageShell";
import { link, muted, rule, sectionTitle, titleLink } from "@/lib/styles";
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
      <PageShell
        title="Blog"
        back={false}
        intro={
          <>
            Short posts about things I build, break, and figure out. There is a{" "}
            <a href="/blog/feed.xml" className={link}>
              feed
            </a>{" "}
            too (or{" "}
            <a href="/blog/rss.xml" className={link}>
              RSS
            </a>
            ).
          </>
        }
      >
        <div className="flex flex-col gap-8">
          {postsByYear().map(([year, yearPosts]) => (
            <section
              key={year}
              aria-labelledby={`year-${year}`}
              className="grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-[8rem_minmax(0,1fr)]"
            >
              <h2 id={`year-${year}`} className={sectionTitle}>
                {year}
              </h2>
              <ul>
                {yearPosts.map((post) => (
                  <li
                    key={post.slug}
                    className={`border-b py-3 first:pt-0 last:border-b-0 ${rule}`}
                  >
                    <h3 className="flex flex-col gap-0.5">
                      <Link
                        href={`/blog/${post.slug}`}
                        className={`text-xl leading-snug ${titleLink}`}
                      >
                        {post.title}
                      </Link>
                      <span className={`text-sm ${muted}`}>
                        <time dateTime={post.date}>
                          {formatShortPostDate(post)}
                        </time>
                        {" · "}
                        {post.description}
                      </span>
                    </h3>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </PageShell>
    </>
  );
}
