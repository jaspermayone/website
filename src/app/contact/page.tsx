import PageShell from "@/components/PageShell";
import ProfilePhotos, { profilePhotos } from "@/components/ProfilePhotos";
import { Metadata } from "next";
import ExternalLink from "@/components/ExternalLink";
import { Link } from "next-view-transitions";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";
import { link, rule, sectionTitle, soft } from "@/lib/styles";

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
      <PageShell title="Contact">
        <section className="grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-[12rem_minmax(0,1fr)]">
          <h2 className={sectionTitle}>Get in Touch</h2>
          <div className={`max-w-[44em] space-y-4 text-lg ${soft}`}>
            <p>You can email me at me [at] jaspermayone [dot] com</p>
            <p>
              I can also be reached on Signal at{" "}
              <ExternalLink
                className={link}
                href="https://signal.me/#eu/jaspermayone.10"
              >
                @jaspermayone.10
              </ExternalLink>
            </p>
            <p>
              Want my phone number? Let&apos;s be friends first! I promise I
              respond super quick on the other platforms 😁
            </p>

            <p>
              You can verify my identity and all the ways I might contact you on
              my{" "}
              <Link className={link} href="/verify">
                identity verification page
              </Link>
              .
            </p>
          </div>
        </section>

        <div className={`mt-8 border-t ${rule}`}>
          <ProfilePhotos />
        </div>
      </PageShell>
    </>
  );
}
