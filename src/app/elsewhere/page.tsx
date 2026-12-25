import PageShell from "@/components/PageShell";
import { appearances } from "@/lib/defs";
import { Metadata } from "next";
import ExternalLink from "@/components/ExternalLink";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";
import { formatLooseDate } from "@/lib/lately";
import { muted, rule, sectionTitle, soft, titleLink } from "@/lib/styles";
import type { Appearance } from "@/lib/types";

export const metadata: Metadata = {
  title: "Elsewhere",
  description:
    "A list of Jasper Mayone's writings, contributions, and appearances on sites other than this one.",
  alternates: {
    canonical: "https://jaspermayone.com/elsewhere",
  },
};

const elsewherePageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/elsewhere#webpage",
      url: "https://jaspermayone.com/elsewhere",
      name: "Elsewhere - Jasper Mayone",
      description:
        "A list of Jasper Mayone's writings, contributions, and appearances on sites other than this one.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      mainEntity: {
        "@id": "https://jaspermayone.com/elsewhere#appearances",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        "@id": "https://jaspermayone.com/elsewhere#breadcrumb",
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
            name: "Elsewhere",
            item: "https://jaspermayone.com/elsewhere",
          },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://jaspermayone.com/elsewhere#appearances",
      name: "Appearances and Writings by Jasper Mayone",
      description:
        "Writings, contributions, and appearances on sites other than jaspermayone.com",
      numberOfItems: appearances.length,
      itemListElement: appearances.map((appearance, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": appearance.type === "theater" ? "TheaterEvent" : "Article",
          name: appearance.title,
          url: appearance.url,
          datePublished: appearance.date,
          publisher: {
            "@type": "Organization",
            name: appearance.platform,
          },
          ...(appearance.description && {
            description: appearance.description,
          }),
          ...(appearance.role && {
            contributor: {
              "@type": "Person",
              name: "Jasper Mayone",
              "@id": "https://jaspermayone.com/#person",
            },
          }),
        },
      })),
    },
  ],
};

// "article", or "talk · speaker" when the entry has a role.
function kind(appearance: Appearance): string {
  return [appearance.type, appearance.role].filter(Boolean).join(" · ");
}

export default function Elsewhere() {
  // Sort appearances by date (most recent first)
  const sortedAppearances = appearances.toSorted(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  // The newest three are shown large, like "Start here" on /portfolio.
  const latest = sortedAppearances.slice(0, 3);
  const earlier = sortedAppearances.slice(3);

  return (
    <>
      <Script
        id="elsewhere-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(elsewherePageSchema),
        }}
      />
      <PageShell
        title="Elsewhere"
        intro={
          <>a list of output or writings on sites other than one&apos;s own</>
        }
      >
        {sortedAppearances.length === 0 ? (
          <p className={muted}>No appearances yet. Check back soon!</p>
        ) : (
          <>
            <section
              aria-labelledby="latest"
              className="grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-[12rem_minmax(0,1fr)]"
            >
              <h2 id="latest" className={sectionTitle}>
                Latest
              </h2>
              <ul className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-3">
                {latest.map((appearance) => (
                  <li key={appearance.url} className="flex flex-col gap-1">
                    <h3 className="text-2xl leading-tight tracking-[-0.02em]">
                      <ExternalLink href={appearance.url} className={titleLink}>
                        {appearance.title}
                      </ExternalLink>
                    </h3>
                    {appearance.description && (
                      <p className={soft}>{appearance.description}</p>
                    )}
                    <p className={`text-sm ${muted}`}>
                      {[appearance.platform, kind(appearance)]
                        .filter(Boolean)
                        .join(" · ")}
                      {" · "}
                      <time dateTime={appearance.date}>
                        {formatLooseDate(appearance.date.slice(0, 7))}
                      </time>
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {earlier.length > 0 && (
              <section
                aria-labelledby="earlier"
                className={`mt-8 grid grid-cols-1 gap-x-10 gap-y-3 border-t pt-5 md:grid-cols-[12rem_minmax(0,1fr)] ${rule}`}
              >
                <h2 id="earlier" className={sectionTitle}>
                  Earlier
                </h2>
                <ul>
                  {earlier.map((appearance) => (
                    <li
                      key={appearance.url}
                      className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-0.5 border-b py-2.5 first:pt-0 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_10rem_5rem] ${rule}`}
                    >
                      <h3 className="text-lg leading-snug">
                        <ExternalLink
                          href={appearance.url}
                          className={titleLink}
                        >
                          {appearance.title}
                        </ExternalLink>
                      </h3>
                      <p
                        className={`order-last col-span-2 text-sm lg:order-none lg:col-span-1 ${soft}`}
                      >
                        {appearance.platform}
                      </p>
                      <p className={`hidden text-sm lg:block ${muted}`}>
                        {kind(appearance)}
                      </p>
                      <p className={`text-sm lg:text-right ${muted}`}>
                        <time dateTime={appearance.date}>
                          {formatLooseDate(appearance.date.slice(0, 7))}
                        </time>
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </PageShell>
    </>
  );
}
