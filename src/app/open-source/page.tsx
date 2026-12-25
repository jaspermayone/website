import PageShell from "@/components/PageShell";
import { Metadata } from "next";
import Script from "next/script";
import { maintainedProjects, contributions, hostedServices } from "@/lib/defs";
import { OpenSourceContent } from "./OpenSourceContent";
import { safeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Open Source",
  description:
    "Jasper Mayone's open source contributions, maintained projects, and hosted services.",
  keywords: [
    "open source",
    "github",
    "contributions",
    "projects",
    "jasper mayone",
    "foss",
  ],
  alternates: {
    canonical: "https://jaspermayone.com/open-source",
  },
};

const openSourceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/open-source#webpage",
      url: "https://jaspermayone.com/open-source",
      name: "Open Source - Jasper Mayone",
      description:
        "Jasper Mayone's open source contributions, maintained projects, and hosted services.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      mainEntity: {
        "@id": "https://jaspermayone.com/open-source#projects",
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
            name: "Open Source",
            item: "https://jaspermayone.com/open-source",
          },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://jaspermayone.com/open-source#projects",
      name: "Open Source Projects",
      numberOfItems: maintainedProjects.length,
      itemListElement: maintainedProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: project.name,
          description: project.description,
          codeRepository: `https://github.com/${project.repo}`,
        },
      })),
    },
  ],
};

export default function OpenSourcePage() {
  return (
    <>
      <Script
        id="open-source-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(openSourceSchema),
        }}
      />
      <PageShell
        title="Open Source"
        intro="I believe in open source software. Here are the projects I maintain, my contributions to others, and the services I host."
      >
        <OpenSourceContent
          projects={maintainedProjects}
          contributions={contributions}
          services={hostedServices}
        />
      </PageShell>
    </>
  );
}
