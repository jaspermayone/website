import PageShell from "@/components/PageShell";
import { link, muted, rule, soft } from "@/lib/styles";
import { projects } from "@/lib/defs";
import { Metadata } from "next";
import Image from "next/image";
import ExternalLink from "@/components/ExternalLink";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "A collection of projects and work by Jasper Mayone - web applications, tools, and creative endeavors.",
  keywords: [
    "portfolio",
    "projects",
    "web development",
    "jasper mayone projects",
    "coding portfolio",
  ],
  alternates: {
    canonical: "https://jaspermayone.com/portfolio",
  },
};

const portfolioSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/portfolio#webpage",
      url: "https://jaspermayone.com/portfolio",
      name: "Portfolio - Jasper Mayone",
      description:
        "A collection of projects and work by Jasper Mayone - web applications, tools, and creative endeavors.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      mainEntity: {
        "@id": "https://jaspermayone.com/portfolio#projects",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        "@id": "https://jaspermayone.com/portfolio#breadcrumb",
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
            name: "Portfolio",
            item: "https://jaspermayone.com/portfolio",
          },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://jaspermayone.com/portfolio#projects",
      name: "Portfolio Projects",
      description: "Software projects and creative work by Jasper Mayone",
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: project.title,
          description: project.description,
          ...(project.link && { url: project.link }),
          ...(project.github && {
            codeRepository: `https://github.com/${project.github}`,
          }),
          ...(project.date && { dateCreated: project.date }),
          ...(project.image && {
            image: project.image.startsWith("http")
              ? project.image
              : `https://jaspermayone.com${project.image}`,
          }),
          ...(project.tags && { keywords: project.tags.join(", ") }),
          author: {
            "@id": "https://jaspermayone.com/#person",
          },
        },
      })),
    },
  ],
};

export default function Portfolio() {
  // Sort projects by order field, with projects without order at the end
  const sortedProjects = projects.toSorted((a, b) => {
    if (a.order === undefined && b.order === undefined) return 0;
    if (a.order === undefined) return 1;
    if (b.order === undefined) return -1;
    return a.order - b.order;
  });

  return (
    <>
      <Script
        id="portfolio-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(portfolioSchema),
        }}
      />
      <PageShell
        title="Portfolio"
        intro="A collection of projects I've worked on, ranging from web applications to creative tools and experiments."
      >
        <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
          {sortedProjects.map((project, index) => (
            <li
              key={project.title}
              className={`flex items-start gap-4 border-b py-4 ${rule}`}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h2 className="text-xl leading-snug">{project.title}</h2>
                <p className={soft}>{project.description}</p>
                {project.tags && project.tags.length > 0 && (
                  <p className={`text-sm ${muted}`}>
                    {project.tags.join(" · ")}
                  </p>
                )}
                <p className="flex flex-wrap items-baseline gap-x-4 text-sm">
                  {project.date && (
                    <span className={muted}>{project.date}</span>
                  )}
                  {project.link && (
                    <ExternalLink
                      href={project.link}
                      className={link}
                      aria-label="Visit project"
                    >
                      Visit
                    </ExternalLink>
                  )}
                  {project.github && (
                    <ExternalLink
                      href={`https://github.com/${project.github}`}
                      className={link}
                      aria-label="View on GitHub"
                    >
                      GitHub
                    </ExternalLink>
                  )}
                </p>
              </div>
              {project.image && (
                <Image
                  src={project.image}
                  alt={project.title}
                  width={288}
                  height={192}
                  className="aspect-[3/2] w-24 shrink-0 rounded-lg object-cover sm:w-36"
                  priority={index < 3}
                  sizes="(min-width: 640px) 9rem, 6rem"
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAE0lEQVR42mNk+P+fgYGBgQEAAP8A/ueJdwEAAAAASUVORK5CYII="
                />
              )}
            </li>
          ))}
        </ul>
      </PageShell>
    </>
  );
}
