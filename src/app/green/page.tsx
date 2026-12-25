import PageShell from "@/components/PageShell";
import { Metadata } from "next";
import ExternalLink from "@/components/ExternalLink";
import { Link } from "next-view-transitions";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";
import { link, muted, rule, sectionTitle, soft } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Green",
  description: "How I try to live sustainably.",
  alternates: {
    canonical: "https://jaspermayone.com/green",
  },
};

const greenPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/green#webpage",
      url: "https://jaspermayone.com/green",
      name: "Green - Jasper Mayone",
      description: "How I try to live sustainably.",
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
            name: "Green",
            item: "https://jaspermayone.com/green",
          },
        ],
      },
    },
  ],
};

const carbonStats = [
  { value: "0.17g", label: "CO₂ per page view" },
  { value: "20.7kg", label: "Annual CO₂ (10k views/mo)" },
  { value: "0.47", label: "kWh per year" },
];

export default function Green() {
  return (
    <>
      <Script
        id="green-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(greenPageSchema),
        }}
      />
      <PageShell
        title="Green"
        intro={
          <>
            I love the environment! I&apos;m a big fan of green energy and
            sustainability. I&apos;m always looking for ways to reduce my carbon
            footprint and make a positive impact on the planet.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section>
            <div
              className={`flex items-baseline justify-between gap-4 border-b pb-3 ${rule}`}
            >
              <h2 className={sectionTitle}>Website Carbon Rating</h2>
              <span className="text-4xl leading-none text-[#4c6b57] dark:text-[#8fb09b]">
                A
              </span>
            </div>

            <dl
              className={`grid grid-cols-1 gap-x-10 gap-y-3 border-b py-4 sm:grid-cols-3 ${rule}`}
            >
              {carbonStats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className={`text-sm ${muted}`}>{stat.label}</dt>
                  <dd className="text-3xl leading-tight">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <p className={`py-3 ${soft}`}>
              This website produces minimal carbon emissions with just{" "}
              <span className="text-zinc-900 dark:text-zinc-100">
                0.17 grams of CO₂
              </span>{" "}
              per page view. That&apos;s excellent for web sustainability!
            </p>

            <ExternalLink
              href="https://www.websitecarbon.com/website/jaspermayone-com/"
              className={link}
            >
              View full report on Website Carbon →
            </ExternalLink>
          </section>

          <div className={`flex max-w-[34em] flex-col gap-4 ${soft}`}>
            <p>
              My house has solar panels and we also store that energy in
              batteries in case of a power outage.
            </p>
            <p>
              I always love seeing cool sustainability and green projects. If
              you find one or are working on one, please let me know! My{" "}
              <Link href="/contact" className={link}>
                contact page
              </Link>{" "}
              has all the ways I can be reached.
            </p>
          </div>
        </div>
      </PageShell>
    </>
  );
}
