import PageShell from "@/components/PageShell";
import { muted, rule, titleLink } from "@/lib/styles";
import { podcasts } from "@/lib/defs";
import { Metadata } from "next";
import ExternalLink from "@/components/ExternalLink";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Podroll",
  description: "Podcasts I recommend.",
  alternates: {
    canonical: "https://jaspermayone.com/podroll",
  },
};

const podrollPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/podroll#webpage",
      url: "https://jaspermayone.com/podroll",
      name: "Podroll - Jasper Mayone",
      description: "Podcasts I recommend.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      mainEntity: {
        "@id": "https://jaspermayone.com/podroll#podcast-list",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        "@id": "https://jaspermayone.com/podroll#breadcrumb",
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
            name: "Podroll",
            item: "https://jaspermayone.com/podroll",
          },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://jaspermayone.com/podroll#podcast-list",
      name: "Recommended Podcasts",
      description: "Podcasts recommended by Jasper Mayone",
      numberOfItems: podcasts.length,
      itemListElement: podcasts.map((podcast, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "PodcastSeries",
          name: podcast.name,
          description: podcast.description,
          url: podcast.url,
        },
      })),
    },
  ],
};

export default function Podroll() {
  return (
    <>
      <Script
        id="podroll-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(podrollPageSchema),
        }}
      />
      <PageShell title="Podcasts">
        <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
          {podcasts.map((podcast) => (
            <li key={podcast.url} className={`border-b ${rule}`}>
              <ExternalLink
                href={podcast.url}
                className="group flex flex-col gap-0.5 py-3"
              >
                <h2
                  className={`text-xl leading-snug ${titleLink} group-hover:text-[#34493c] dark:group-hover:text-[#b5cdbd]`}
                >
                  {podcast.name}
                </h2>
                <p className={`text-sm ${muted}`}>{podcast.description}</p>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </PageShell>
    </>
  );
}
