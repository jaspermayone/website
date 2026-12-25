import PageShell from "@/components/PageShell";
import { link, muted, rule, sectionTitle, soft, titleLink } from "@/lib/styles";
import { projects } from "@/lib/defs";
import { getLanguageColor, primaryLanguage } from "@/lib/languages";
import type { ProjectItem } from "@/lib/types";
import { Metadata } from "next";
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

// The title of a project, as a link to the project (or to its source when
// it has no site of its own).
function ProjectTitle({ project }: { project: ProjectItem }) {
  const href =
    project.link ??
    (project.github ? `https://github.com/${project.github}` : undefined);
  if (!href) return <>{project.title}</>;
  return (
    <ExternalLink href={href} className={titleLink}>
      {project.title}
    </ExternalLink>
  );
}

// The main language of a project, with its colour dot. A project with no
// language tag shows its first tag.
function Language({ tags }: { tags?: string[] }) {
  const language = primaryLanguage(tags);
  const label = language ?? tags?.[0];
  if (!label) return null;
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <span
        aria-hidden
        className="size-2 shrink-0 rounded-full"
        style={{
          backgroundColor: language ? getLanguageColor(language) : "#a1a1aa",
        }}
      />
      {label}
    </span>
  );
}

// A link to the source, for a project whose title goes to its own site.
function Source({ project }: { project: ProjectItem }) {
  if (!project.link || !project.github) return null;
  return (
    <ExternalLink
      href={`https://github.com/${project.github}`}
      className={link}
      aria-label={`Source of ${project.title}`}
    >
      Source
    </ExternalLink>
  );
}

export default function Portfolio() {
  // Sort projects by order field, with projects without order at the end
  const sortedProjects = projects.toSorted((a, b) => {
    if (a.order === undefined && b.order === undefined) return 0;
    if (a.order === undefined) return 1;
    if (b.order === undefined) return -1;
    return a.order - b.order;
  });

  // The first three are the ones to look at first.
  const featured = sortedProjects.slice(0, 3);
  const rest = sortedProjects.slice(3);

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
        back={false}
        intro="A collection of projects I've worked on, ranging from web applications to creative tools and experiments."
      >
        <section
          aria-labelledby="featured"
          className="grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-[12rem_minmax(0,1fr)]"
        >
          <h2 id="featured" className={sectionTitle}>
            Start here
          </h2>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-3">
            {featured.map((project) => (
              <li key={project.title} className="flex flex-col gap-1">
                <h3 className="text-2xl leading-tight tracking-[-0.02em]">
                  <ProjectTitle project={project} />
                </h3>
                <p className={soft}>{project.description}</p>
                <p
                  className={`flex flex-wrap items-center gap-x-3 text-sm ${muted}`}
                >
                  <Language tags={project.tags} />
                  <span>{project.date}</span>
                  <Source project={project} />
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="all-projects"
          className={`mt-8 grid grid-cols-1 gap-x-10 gap-y-3 border-t pt-5 md:grid-cols-[12rem_minmax(0,1fr)] ${rule}`}
        >
          <h2 id="all-projects" className={sectionTitle}>
            Everything else
          </h2>
          <ul>
            {rest.map((project) => (
              <li
                key={project.title}
                className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-0.5 border-b py-2.5 first:pt-0 lg:grid-cols-[13rem_minmax(0,1fr)_10rem_3rem_4rem] ${rule}`}
              >
                <h3 className="text-lg leading-snug">
                  <ProjectTitle project={project} />
                </h3>
                <p
                  className={`order-last col-span-2 text-sm lg:order-none lg:col-span-1 lg:truncate ${muted}`}
                  title={project.description}
                >
                  {project.description}
                </p>
                <p className={`hidden text-sm lg:block ${muted}`}>
                  <Language tags={project.tags} />
                </p>
                <p className={`text-sm ${muted}`}>{project.date}</p>
                <p className="hidden text-sm lg:block">
                  <Source project={project} />
                </p>
              </li>
            ))}
          </ul>
        </section>
      </PageShell>
    </>
  );
}
