import PageShell from "@/components/PageShell";
import { appearances } from "@/lib/defs";
import { Metadata } from "next";
import ExternalLink from "@/components/ExternalLink";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";
import { muted, rule, soft, titleLink } from "@/lib/styles";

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

export default function Elsewhere() {
  // Sort appearances by date (most recent first)
  const sortedAppearances = appearances.toSorted(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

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
          <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
            {sortedAppearances.map((appearance) => (
              <li key={appearance.url} className={`border-b py-3 ${rule}`}>
                <ExternalLink
                  href={appearance.url}
                  className="group flex flex-col gap-0.5"
                >
                  <h2
                    className={`text-xl leading-snug group-hover:text-[#34493c] dark:group-hover:text-[#c9e4d5] ${titleLink}`}
                  >
                    {appearance.title}
                  </h2>
                  <p className={`text-sm ${muted}`}>
                    {appearance.platform}
                    {appearance.type && ` · ${appearance.type}`}
                    {appearance.role && ` · ${appearance.role}`}
                    {" · "}
                    <time dateTime={appearance.date} suppressHydrationWarning>
                      {new Date(appearance.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </p>
                  {appearance.description && (
                    <p className={`text-sm ${soft}`}>
                      {appearance.description}
                    </p>
                  )}
                </ExternalLink>
              </li>
            ))}
          </ul>
        )}
      </PageShell>
    </>
  );
}
