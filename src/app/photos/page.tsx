import ExternalLink from "@/components/ExternalLink";
import PageShell from "@/components/PageShell";
import PhotoGallery from "@/components/PhotoGallery";
import PhotoShield from "@/components/PhotoShield";
import { photos } from "@/lib/photos";
import { Metadata } from "next";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";
import { link } from "@/lib/styles";

// Rendered per request so the gallery order is shuffled on every visit.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Photos",
  description: "A gallery of photos taken by Jasper Mayone.",
  alternates: {
    canonical: "https://jaspermayone.com/photos",
  },
};

const photosPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/photos#webpage",
      url: "https://jaspermayone.com/photos",
      name: "Photos - Jasper Mayone",
      description: "A gallery of photos taken by Jasper Mayone.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      mainEntity: {
        "@id": "https://jaspermayone.com/photos#gallery",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        "@id": "https://jaspermayone.com/photos#breadcrumb",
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
            name: "Photos",
            item: "https://jaspermayone.com/photos",
          },
        ],
      },
    },
    {
      "@type": "ImageGallery",
      "@id": "https://jaspermayone.com/photos#gallery",
      name: "Photos by Jasper Mayone",
      description: "A gallery of photos taken by Jasper Mayone",
      author: {
        "@id": "https://jaspermayone.com/#person",
      },
      image: photos.map((photo, index) => ({
        "@type": "ImageObject",
        contentUrl: `https://jaspermayone.com${photo.image.src}`,
        position: index + 1,
        copyrightNotice: "© Jasper Mayone",
        creditText: "Jasper Mayone",
        creator: {
          "@id": "https://jaspermayone.com/#person",
        },
      })),
    },
  ],
};

const shuffle = <T,>(items: T[]): T[] => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

export default function Photos() {
  const shuffledPhotos = shuffle(photos);

  return (
    <>
      <Script
        id="photos-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(photosPageSchema),
        }}
      />
      <PageShell
        title="Photos"
        intro={
          <>
            A gallery of some of the photos I&apos;ve taken over the years. You
            can find more on my Instagram{" "}
            <ExternalLink
              className={link}
              href="https://www.instagram.com/jasper.mayone.photography"
              aria-label="Jasper's photography Instagram"
            >
              @jasper.mayone.photography
            </ExternalLink>
            . All photos &copy; Jasper Mayone. All rights reserved.
          </>
        }
      >
        <PhotoShield>
          <PhotoGallery photos={shuffledPhotos} />
        </PhotoShield>
      </PageShell>
    </>
  );
}
