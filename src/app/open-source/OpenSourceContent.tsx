"use client";

import { useMemo } from "react";
import { useGitHubStats } from "@/hooks/useGitHubStats";
import { OpenSourceCard } from "@/components/OpenSourceCard";
import {
  MaintainedProject,
  OpenSourceContribution,
  HostedService,
} from "@/lib/types";
import ExternalLink from "@/components/ExternalLink";
import { link, muted, rule, sectionTitle, titleLink } from "@/lib/styles";

// The heading on the left, the items on the right.
const section =
  "grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-[14rem_minmax(0,1fr)]";

interface OpenSourceContentProps {
  projects: MaintainedProject[];
  contributions: OpenSourceContribution[];
  services: HostedService[];
}

export function OpenSourceContent({
  projects,
  contributions,
  services,
}: OpenSourceContentProps) {
  // Collect all GitHub repos for stats fetching
  const allRepos = useMemo(() => {
    const repos: string[] = [];

    for (const p of projects) repos.push(p.repo);
    for (const c of contributions) repos.push(c.repo);
    for (const s of services) {
      if (s.repo) repos.push(s.repo);
    }

    return [...new Set(repos)]; // Deduplicate
  }, [projects, contributions, services]);

  const { stats, loading } = useGitHubStats(allRepos);

  // Sort projects: featured first, then by stars
  const sortedProjects = useMemo(() => {
    return projects.toSorted((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      const starsA = stats[a.repo]?.stars || 0;
      const starsB = stats[b.repo]?.stars || 0;
      return starsB - starsA;
    });
  }, [projects, stats]);

  return (
    <div className="flex flex-col gap-8">
      {/* Section 1: Maintained Projects */}
      <section className={section}>
        <div className="flex flex-col gap-1">
          <h2 className={sectionTitle}>Maintained Projects</h2>
          <p className={`text-sm ${muted}`}>
            Projects I actively maintain and develop.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
          {sortedProjects.map((project) => (
            <OpenSourceCard
              key={project.repo}
              name={project.name}
              description={project.description}
              repo={project.repo}
              stats={stats[project.repo]}
              loading={loading}
              featured={project.featured}
            />
          ))}
        </ul>
      </section>

      {/* Section 2: Contributions */}
      {contributions.length > 0 && (
        <section className={`${section} border-t pt-5 ${rule}`}>
          <div className="flex flex-col gap-1">
            <h2 className={sectionTitle}>Contributions to Other Projects</h2>
            <p className={`text-sm ${muted}`}>
              Open source projects I&apos;ve contributed to.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {contributions.map((contribution) => (
              <li
                key={contribution.repo}
                className={`flex flex-col gap-0.5 border-b py-3 ${rule}`}
              >
                <span className={`text-sm ${muted}`}>
                  {contribution.contributionType}
                </span>
                <ExternalLink
                  href={`https://github.com/${contribution.repo}`}
                  className={`text-xl leading-snug ${titleLink}`}
                >
                  {contribution.project}
                </ExternalLink>
                {contribution.description && (
                  <p className={`text-sm ${muted}`}>
                    {contribution.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Section 3: Hosted Services */}
      {services.length > 0 && (
        <section className={`${section} border-t pt-5 ${rule}`}>
          <div className="flex flex-col gap-1">
            <h2 className={sectionTitle}>Hosted Services</h2>
            <p className={`text-sm ${muted}`}>
              Live services and applications I host and maintain.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {services.map((service) => (
              <li
                key={service.name}
                className={`flex flex-col gap-0.5 border-b py-3 ${rule}`}
              >
                <h3 className="text-xl leading-snug">
                  <ExternalLink href={service.url} className={titleLink}>
                    {service.name}
                  </ExternalLink>
                  {service.status && service.status !== "active" && (
                    <span className={`text-sm ${muted}`}>
                      {" · "}
                      {service.status}
                    </span>
                  )}
                </h3>
                <p className={`text-sm ${muted}`}>{service.description}</p>
                {service.repo && (
                  <p className="text-sm">
                    <ExternalLink
                      href={`https://github.com/${service.repo}`}
                      className={link}
                    >
                      Source
                    </ExternalLink>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
