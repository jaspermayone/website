import PageShell from "@/components/PageShell";
import { Coffee, Heart } from "lucide-react";
import { Link } from "next-view-transitions";
import { Metadata } from "next";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";
import { muted, rule, soft, titleLink } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Support Me",
  description:
    "Ways to support my work - open source projects, writing, and creative endeavors.",
  keywords: ["support", "donate", "buy me a coffee", "jasper mayone support"],
  alternates: {
    canonical: "https://jaspermayone.com/support-me",
  },
};

const supportPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/support-me#webpage",
      url: "https://jaspermayone.com/support-me",
      name: "Support Me - Jasper Mayone",
      description:
        "Ways to support my work - open source projects, writing, and creative endeavors.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        "@id": "https://jaspermayone.com/support-me#breadcrumb",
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
            name: "Support Me",
            item: "https://jaspermayone.com/support-me",
          },
        ],
      },
    },
  ],
};

export default function SupportMe() {
  return (
    <>
      <Script
        id="support-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(supportPageSchema),
        }}
      />
      <PageShell
        title="Support"
        intro={
          <>
            If you&apos;ve found my open source projects, writing, or other work
            helpful, consider supporting me. It&apos;s entirely optional but
            greatly appreciated!
          </>
        }
      >
        <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
          <div className={`border-b pb-4 ${rule}`}>
            <Link
              href="/to/buy-me-a-coffee"
              className={`flex items-center gap-3 ${titleLink}`}
            >
              <Coffee size={24} aria-hidden className="shrink-0" />
              <span className="flex flex-col">
                <span className="text-xl leading-snug">Buy Me a Coffee</span>
                <span className={`text-sm ${muted}`}>@jaspermayone</span>
              </span>
            </Link>
          </div>

          <div className={`flex items-start gap-2 border-b pb-4 ${rule}`}>
            <Heart
              size={18}
              aria-hidden
              className="mt-1 shrink-0 text-pink-600 dark:text-pink-400"
            />
            <p className={soft}>
              No pressure at all! Starring my repos on GitHub, sharing my
              projects, or just saying hi is also a wonderful way to show
              support.
            </p>
          </div>
        </div>
      </PageShell>
    </>
  );
}
