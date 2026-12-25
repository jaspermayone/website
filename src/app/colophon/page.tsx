import PageShell from "@/components/PageShell";
import { link, muted, rule, sectionTitle, soft } from "@/lib/styles";
import { Metadata } from "next";
import ExternalLink from "@/components/ExternalLink";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Colophon",
  description:
    "A comprehensive look at the evolution, tools, and technologies that power this website.",
  alternates: {
    canonical: "https://jaspermayone.com/colophon",
  },
};

const techStack = [
  {
    name: "Next.js",
    description:
      "React framework that enables server-side rendering and static site generation",
    url: "https://nextjs.org",
    category: "framework",
  },
  {
    name: "React",
    description: "JavaScript library for building user interfaces",
    url: "https://react.dev",
    category: "library",
  },
  {
    name: "Tailwind CSS",
    description: "Utility-first CSS framework",
    url: "https://tailwindcss.com",
    category: "styling",
  },
  {
    name: "shadcn/ui",
    description: "Reusable component library built with Radix UI and Tailwind",
    url: "https://ui.shadcn.com",
    category: "components",
  },
  {
    name: "Framer Motion",
    description: "Animation library for React",
    url: "https://www.framer.com/motion",
    category: "animation",
  },
  {
    name: "react-i18next",
    description: "Internationalization framework",
    url: "https://react.i18next.com",
    category: "i18n",
  },
  {
    name: "TypeScript",
    description:
      "Strongly typed programming language that builds on JavaScript",
    url: "https://www.typescriptlang.org",
    category: "language",
  },
];

const devTools = [
  { name: "Windsurf", description: "AI-powered code editor" },
  { name: "VS Code", description: "Source code editor" },
  { name: "GitHub", description: "Version control and collaboration" },
  { name: "Claude", description: "AI assistant for development" },
  { name: "Dia Browser", description: "Web development and testing" },
];

const colophonPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/colophon#webpage",
      url: "https://jaspermayone.com/colophon",
      name: "Colophon - Jasper Mayone",
      description:
        "A comprehensive look at the evolution, tools, and technologies that power this website.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      mainEntity: {
        "@id": "https://jaspermayone.com/colophon#tech-stack",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        "@id": "https://jaspermayone.com/colophon#breadcrumb",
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
            name: "Colophon",
            item: "https://jaspermayone.com/colophon",
          },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://jaspermayone.com/colophon#tech-stack",
      name: "Website Technology Stack",
      description: "Technologies and frameworks powering jaspermayone.com",
      numberOfItems: techStack.length,
      itemListElement: techStack.map((tech, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareApplication",
          name: tech.name,
          description: tech.description,
          url: tech.url,
          applicationCategory: tech.category,
        },
      })),
    },
    {
      "@type": "ItemList",
      "@id": "https://jaspermayone.com/colophon#dev-tools",
      name: "Development Tools",
      description: "Tools used for developing jaspermayone.com",
      numberOfItems: devTools.length,
      itemListElement: devTools.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareApplication",
          name: tool.name,
          description: tool.description,
        },
      })),
    },
  ],
};

// A section: the heading on the left, the content on the right.
const sectionGrid =
  "grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-[12rem_minmax(0,1fr)]";

export default function Colophon() {
  return (
    <>
      <Script
        id="colophon-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(colophonPageSchema),
        }}
      />
      <PageShell
        title="Colophon"
        intro="The tools, technologies, and people behind this website."
      >
        <div className="flex flex-col gap-6">
          <section aria-labelledby="site-history" className={sectionGrid}>
            <h2 id="site-history" className={sectionTitle}>
              Site History
            </h2>
            <p className={soft}>
              The original site was developed by{" "}
              <ExternalLink href="https://aram.sh" className={link}>
                Aram Shiva
              </ExternalLink>
              .
            </p>
          </section>

          <section
            aria-labelledby="technology-stack"
            className={`${sectionGrid} border-t pt-5 ${rule}`}
          >
            <h2 id="technology-stack" className={sectionTitle}>
              Technology Stack
            </h2>
            <ul className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {techStack.map((tech) => (
                <li key={tech.name}>
                  <h3 className="text-xl leading-snug">{tech.name}</h3>
                  <p className={`text-sm ${muted}`}>{tech.category}</p>
                  <p className={soft}>{tech.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="hosting"
            className={`${sectionGrid} border-t pt-5 ${rule}`}
          >
            <h2 id="hosting" className={sectionTitle}>
              Hosting & Deployment
            </h2>
            <div className="flex max-w-[44em] flex-col gap-1">
              <h3 className="text-xl leading-snug">Vercel Platform</h3>
              <p className={soft}>
                The site is hosted on{" "}
                <ExternalLink href="https://vercel.com" className={link}>
                  Vercel
                </ExternalLink>
                , which provides seamless deployment from GitHub, automatic
                HTTPS, and global CDN distribution.
              </p>
              <p className={`text-sm ${muted}`}>
                GitHub Integration · Automatic HTTPS · Global CDN
              </p>
            </div>
          </section>

          <section
            aria-labelledby="development-tools"
            className={`${sectionGrid} border-t pt-5 ${rule}`}
          >
            <h2 id="development-tools" className={sectionTitle}>
              Development Tools
            </h2>
            <ul className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {devTools.map((tool) => (
                <li key={tool.name}>
                  <h3 className="text-xl leading-snug">{tool.name}</h3>
                  <p className={soft}>{tool.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="colophon-hardware"
            className={`${sectionGrid} border-t pt-5 ${rule}`}
          >
            <h2 id="colophon-hardware" className={sectionTitle}>
              Hardware
            </h2>
            <div>
              <h3 className="text-xl leading-snug">Apple M4 Pro MacBook Pro</h3>
              <p className={soft}>
                Primary development machine for coding, design, and testing
              </p>
            </div>
          </section>
        </div>
      </PageShell>
    </>
  );
}
