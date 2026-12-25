import PageShell from "@/components/PageShell";
import { muted, rule, sectionTitle } from "@/lib/styles";
import HardwareSection from "@/components/HardwareSection";
import { tools } from "@/lib/defs";
import { Metadata } from "next";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Uses",
  description:
    "Tools, software, and hardware I use daily for development, productivity, and creative work - from code editors to my computers and devices.",
  keywords: [
    "tools",
    "software",
    "hardware",
    "tech setup",
    "development setup",
    "productivity apps",
    "jasper mayone tools",
  ],
  alternates: {
    canonical: "https://jaspermayone.com/uses",
  },
};

const usesPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/uses#webpage",
      url: "https://jaspermayone.com/uses",
      name: "Uses - Jasper Mayone",
      description:
        "Tools, software, and hardware I use daily for development, productivity, and creative work - from code editors to my computers and devices.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      mainEntity: {
        "@id": "https://jaspermayone.com/uses#tools-list",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        "@id": "https://jaspermayone.com/uses#breadcrumb",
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
            name: "Uses",
            item: "https://jaspermayone.com/uses",
          },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://jaspermayone.com/uses#tools-list",
      name: "Tools and Software Used by Jasper Mayone",
      description:
        "Daily tools and software for development, productivity, and creative work",
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareApplication",
          name: tool.result,
          applicationCategory: tool.name,
        },
      })),
    },
  ],
};

export default function Uses() {
  return (
    <>
      <Script
        id="uses-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(usesPageSchema),
        }}
      />
      <PageShell title="Uses">
        <section
          aria-labelledby="what-i-use"
          className="grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-[12rem_minmax(0,1fr)]"
        >
          <h2 id="what-i-use" className={sectionTitle}>
            What I Use
          </h2>
          <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((item) => (
              <li
                key={item.name}
                className={`flex items-baseline gap-2 border-b py-2.5 ${rule}`}
              >
                <span aria-hidden="true">{item.emoji}</span>
                <div className="min-w-0">
                  <div className="leading-snug">{item.name}</div>
                  <div className={`text-sm ${muted}`}>{item.result}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <HardwareSection />
      </PageShell>
    </>
  );
}
