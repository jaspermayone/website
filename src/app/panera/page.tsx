import PageShell from "@/components/PageShell";
import { PaneraCard } from "@/components/PaneraCard";
import { Metadata } from "next";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Panera",
  description:
    "What I usually get at Panera, in case anyone wants to get me Panera.",
  alternates: {
    canonical: "https://jaspermayone.com/panera",
  },
};

const paneraPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/panera#webpage",
      url: "https://jaspermayone.com/panera",
      name: "Panera - Jasper Mayone",
      description:
        "What I usually get at Panera, in case anyone wants to get me Panera.",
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
            name: "Panera",
            item: "https://jaspermayone.com/panera",
          },
        ],
      },
    },
  ],
};

export default function Panera() {
  return (
    <>
      <Script
        id="panera-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(paneraPageSchema),
        }}
      />
      <PageShell
        title="Panera"
        intro={
          <>
            Inspired by people creating /chipotle pages with their Chipotle
            order for when their friends get them Chipotle, here&apos;s what I
            usually get at Panera in case anyone wants to get me Panera and is
            wondering what to get.
          </>
        }
      >
        {/* The pattern stays in this panel, so the header and the footer are
            the same as on every other page and the page transition is too. */}
        <div
          className="rounded-2xl bg-[#4a773c] bg-cover bg-center p-5 sm:p-8"
          style={{ backgroundImage: "url('/images/panera/panera-bg.avif')" }}
        >
          <h2 className="mx-auto mb-6 w-fit rounded-full bg-white px-6 py-2 text-center text-xl text-[#051402] shadow-sm">
            Jasper&apos;s Panera Bread Order
          </h2>
          <div className="mx-auto grid max-w-[62rem] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <PaneraCard
              imagesrc="/images/panera/toastedgardencaprese.webp"
              name="Toasted Garden Caprese"
              calories={890}
              size="Whole"
              text="Customizations: Add Bacon, Sub Black Pepper Focaccia"
              link="https://www.panerabread.com/content/panerabread_com/en-us/menu/products/toasted-garden-caprese.html"
            />

            <PaneraCard
              imagesrc="/images/panera/mangosmoothie.webp"
              name="Mango Smoothie"
              calories={300}
              link="https://www.panerabread.com/content/panerabread_com/en-us/menu/products/mango-smoothie.html"
            />

            <PaneraCard
              imagesrc="/images/panera/cinnamonroll.webp"
              name="Cinnamon Roll"
              calories={520}
              link="https://www.panerabread.com/content/panerabread_com/en-us/menu/products/cinnamon-roll.html"
            />
          </div>
        </div>
      </PageShell>
    </>
  );
}
