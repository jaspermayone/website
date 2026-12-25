import PageShell from "@/components/PageShell";
import { socialLinks } from "@/lib/defs";
import { Metadata } from "next";
import ExternalLink from "@/components/ExternalLink";
import { Link } from "next-view-transitions";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";
import { link, muted, rule, soft, titleLink } from "@/lib/styles";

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
      <PageShell title="Contact" back={false}>
        <div className="grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <section className="flex min-w-0 flex-col gap-4">
            <p className={`text-sm ${muted}`}>Email</p>
            <p className="text-[clamp(1.5rem,4.2vw,3rem)] leading-[1.1] tracking-[-0.02em] text-balance">
              You can email me at me [at] jaspermayone [dot] com
            </p>
            <p className={`max-w-[34em] text-lg ${soft}`}>
              Want my phone number? Let&apos;s be friends first! I promise I
              respond super quick on the other platforms 😁
            </p>
          </section>

          <aside
            className={`min-w-0 border-t pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 ${rule}`}
          >
            <h2 className="text-lg">Other ways</h2>
            <ul>
              <li className={`flex flex-col gap-0.5 border-b py-2.5 ${rule}`}>
                <span className={`text-sm ${muted}`}>Signal</span>
                <span className={soft}>
                  I can also be reached on Signal at{" "}
                  <ExternalLink
                    className={link}
                    href="https://signal.me/#eu/jaspermayone.10"
                  >
                    @jaspermayone.10
                  </ExternalLink>
                </span>
              </li>
              <li className={`flex flex-col gap-0.5 border-b py-2.5 ${rule}`}>
                <span className={`text-sm ${muted}`}>Verify</span>
                <span className={soft}>
                  You can verify my identity and all the ways I might contact
                  you on my{" "}
                  <Link className={link} href="/verify">
                    identity verification page
                  </Link>
                  .
                </span>
              </li>
              <li className="flex flex-col gap-0.5 py-2.5">
                <span className={`text-sm ${muted}`}>Elsewhere</span>
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                  {socialLinks.map(({ href, label }) => (
                    // A plain link: /to/* is a redirect to another site.
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={titleLink}
                    >
                      {label}
                    </a>
                  ))}
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </PageShell>
    </>
  );
}
