import Image from "next/image";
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
        <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
          {podcasts.map((podcast) => (
            <li key={podcast.url} className={`border-b ${rule}`}>
              <ExternalLink
                href={podcast.url}
                className="group flex items-center gap-5 py-4"
              >
                {podcast.image && (
                  <Image
                    src={podcast.image}
                    alt=""
                    width={112}
                    height={112}
                    className="size-24 shrink-0 rounded-lg sm:size-28"
                  />
                )}
                <span className="flex min-w-0 flex-col gap-1">
                  <h2
                    className={`text-xl leading-snug ${titleLink} group-hover:text-[#34493c] dark:group-hover:text-[#c9e4d5]`}
                  >
                    {podcast.name}
                  </h2>
                  <p className={`text-sm ${muted}`}>{podcast.description}</p>
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </PageShell>
    </>
  );
}
