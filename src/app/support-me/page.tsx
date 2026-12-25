import PageShell from "@/components/PageShell";
import { Link } from "next-view-transitions";
import { Metadata } from "next";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";
import { featuredProjects, projectHref } from "@/lib/lately";
import { link, muted, rule, sectionTitle, soft, titleLink } from "@/lib/styles";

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

const freeWays = [
  {
    label: "Star a repo",
    text: "Stars help other people find the projects.",
    href: "/open-source",
    linkText: "See my open source work",
  },
  {
    label: "Share a project",
    text: "Send one to somebody who would use it.",
    href: "/portfolio",
    linkText: "Look through the portfolio",
  },
  {
    label: "Say hi",
    text: "I really do like hearing what people built with my stuff.",
    href: "/contact",
    linkText: "Ways to reach me",
  },
];

export default function SupportMe() {
  const working = featuredProjects(3);

  return (
    <>
      <Script
        id="support-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(supportPageSchema),
        }}
      />
      <PageShell title="Support">
        <div className="grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <section className="flex min-w-0 flex-col gap-4">
            <p className={`text-sm ${muted}`}>If you want to chip in</p>
            <p className="text-[clamp(1.5rem,4.2vw,3rem)] leading-[1.1] tracking-[-0.02em] text-balance">
              You can{" "}
              <a
                href="/to/buy-me-a-coffee"
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                buy me a coffee
              </a>
            </p>
            <p className={`max-w-[34em] text-lg ${soft}`}>
              If you&apos;ve found my open source projects, writing, or other
              work helpful, consider supporting me. It&apos;s entirely optional
              but greatly appreciated!
            </p>
            <p className={`max-w-[34em] ${muted}`}>
              I&apos;m also on{" "}
              <a
                href="/to/cloudflare-pay"
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Cloudflare Wallet
              </a>{" "}
              as @jaspermayone.
            </p>
          </section>

          <aside
            className={`min-w-0 border-t pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 ${rule}`}
          >
            <h2 className="text-lg">Free ways</h2>
            <ul>
              {freeWays.map((way) => (
                <li
                  key={way.label}
                  className={`flex flex-col gap-0.5 border-b py-2.5 last:border-b-0 ${rule}`}
                >
                  <span className={`text-sm ${muted}`}>{way.label}</span>
                  <span className={soft}>
                    {way.text}{" "}
                    <Link className={link} href={way.href}>
                      {way.linkText}
                    </Link>
                    .
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <section
          className={`mt-10 grid grid-cols-1 gap-x-10 gap-y-4 border-t pt-5 md:grid-cols-[12rem_minmax(0,1fr)] ${rule}`}
        >
          <h2 className={sectionTitle}>What I&apos;m working on</h2>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-3">
            {working.map((project) => (
              <li key={project.title} className="flex flex-col gap-1">
                <a
                  href={projectHref(project)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-xl leading-tight ${titleLink}`}
                >
                  {project.title}
                </a>
                <p className={`text-sm ${soft}`}>{project.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </PageShell>
    </>
  );
}
