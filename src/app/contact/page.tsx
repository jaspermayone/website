import FOOTER from "@/components/FOOTER";
import MENU from "@/components/MENU";
import ProfilePhotos, { profilePhotos } from "@/components/ProfilePhotos";
import { Metadata } from "next";
import ExternalLink from "@/components/ExternalLink";
import { Link } from "next-view-transitions";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Jasper Mayone - Email, Signal, and verified communication channels for professional inquiries and collaboration.",
  keywords: [
    "contact",
    "email",
    "jasper mayone contact",
    "signal",
    "communication",
    "professional inquiries",
  ],
  alternates: {
    canonical: "https://jaspermayone.com/contact",
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/contact#webpage",
      url: "https://jaspermayone.com/contact",
      name: "Contact - Jasper Mayone",
      description:
        "Contact Jasper Mayone - Email, Signal, and verified communication channels for professional inquiries and collaboration.",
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
            name: "Contact",
            item: "https://jaspermayone.com/contact",
          },
        ],
      },
    },
    {
      "@type": "ImageGallery",
      "@id": "https://jaspermayone.com/contact#pfp",
      name: "Jasper Mayone Profile Photos",
      description:
        "A collection of profile photos used by Jasper Mayone over the years",
      author: {
        "@id": "https://jaspermayone.com/#person",
      },
      image: profilePhotos.map((photo, index) => ({
        "@type": "ImageObject",
        name: photo.name,
        contentUrl: `https://jaspermayone.com${photo.src}`,
        position: index + 1,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How can I contact Jasper Mayone?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can email me at me [at] jaspermayone [dot] com or reach me on Signal at @jaspermayone.10",
          },
        },
        {
          "@type": "Question",
          name: "What's the best way to reach Jasper for professional inquiries?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Email is the best way to reach me for professional inquiries. I respond quickly on all listed platforms.",
          },
        },
        {
          "@type": "Question",
          name: "How can I verify Jasper's identity?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can verify my identity and all the ways I might contact you by checking out the /verify page on my website.",
          },
        },
      ],
    },
  ],
};

export default function Contact() {
  return (
    <>
      <Script
        id="contact-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(contactPageSchema),
        }}
      />
      <div className="flex min-h-screen flex-col">
        <MENU pageFirstWord="Contact" />
        <main className="flex-1">
          <div className="mx-5 mt-4 mb-4">
            <h1
              className="mb-4 text-xl font-semibold text-zinc-800 dark:text-white"
              style={{ fontFamily: "var(--font-balgin)" }}
            >
              Get in Touch
            </h1>

            <div className="space-y-4">
              <p className="text-zinc-600 dark:text-white/70">
                You can email me at me [at] jaspermayone [dot] com
              </p>
              <p className="text-zinc-600 dark:text-white/70">
                I can also be reached on Signal at{" "}
                <ExternalLink
                  className="lnk"
                  href="https://signal.me/#eu/jaspermayone.10"
                >
                  @jaspermayone.10
                </ExternalLink>
              </p>
              <p className="text-zinc-600 dark:text-white/70">
                Want my phone number? Let&apos;s be friends first! I promise I
                respond super quick on the other platforms 😁
              </p>

              <p className="text-zinc-600 dark:text-white/70">
                You can verify my identity and all the ways I might contact you
                on my{" "}
                <Link className="lnk" href="/verify">
                  identity verification page
                </Link>
                .
              </p>
            </div>

            <ProfilePhotos />
          </div>
        </main>
        <FOOTER />
      </div>
    </>
  );
}
