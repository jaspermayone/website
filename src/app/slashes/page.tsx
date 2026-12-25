import PageShell from "@/components/PageShell";
import { link, muted, rule, titleLink } from "@/lib/styles";
import { slashPages } from "@/lib/defs";
import { Metadata } from "next";
import { Link } from "next-view-transitions";
import Script from "next/script";
import ExternalLink from "@/components/ExternalLink";
import { safeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Slashes",
  description:
    "A directory of all slash pages on jaspermayone.com - top-level URLs that may be of interest.",
  keywords: [
    "slash pages",
    "site directory",
    "jasper mayone",
    "personal website",
    "slashpages",
  ],
  alternates: {
    canonical: "https://jaspermayone.com/slashes",
  },
};

const slashesPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/slashes#webpage",
      url: "https://jaspermayone.com/slashes",
      name: "Slashes - Jasper Mayone",
      description:
        "A directory of all slash pages on jaspermayone.com - top-level URLs that may be of interest.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://jaspermayone.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Slashes",
            item: "https://jaspermayone.com/slashes",
          },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://jaspermayone.com/slashes#list",
      name: "Slash Pages Directory",
      description: "Top-level URL pages on jaspermayone.com",
      numberOfItems: slashPages.length,
      itemListElement: slashPages.map((page, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "WebPage",
          name: page.name,
          description: page.description,
          url: `https://jaspermayone.com/${page.slug}`,
        },
      })),
    },
  ],
};

export default function Slashes() {
  const schemaContent = safeJsonLd(slashesPageSchema);

  return (
    <>
      <Script
        id="slashes-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: schemaContent,
        }}
      />
      <PageShell
        title="All pages"
        back={false}
        intro={
          <>
            These are pages on my website, found at a top-level URL, which may
            be of interest. Inspired by{" "}
            <ExternalLink href="https://slashpages.net/" className={link}>
              slashpages.net
            </ExternalLink>
            .
          </>
        }
      >
        {/* h-feed microformat for IndieWeb compatibility */}
        <div className="h-feed">
          <data className="p-name" value="Jasper Mayone - Slash Pages" hidden />
          <data className="p-author h-card" hidden>
            <span className="p-name">Jasper Mayone</span>
            <a className="u-url" href="https://jaspermayone.com">
              jaspermayone.com
            </a>
          </data>
          <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {slashPages.map((page) => (
              <li
                key={page.slug}
                className={`h-entry flex flex-col gap-0.5 border-b py-3 ${rule}`}
              >
                <h2 className="p-name text-xl leading-snug">
                  <Link href={`/${page.slug}`} className={titleLink}>
                    <span className={muted}>/</span>
                    {page.slug}
                  </Link>
                </h2>
                <p className={`p-summary text-sm ${muted}`}>
                  {page.description}
                </p>
                <data
                  className="u-url"
                  value={`https://jaspermayone.com/${page.slug}`}
                  hidden
                />
              </li>
            ))}
          </ul>
        </div>
      </PageShell>
    </>
  );
}
