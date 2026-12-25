"use client";

import { Star, GitFork } from "lucide-react";
import ExternalLink from "@/components/ExternalLink";
import { getLanguageColor } from "@/lib/languages";
import { RepoStats } from "@/lib/types";
import { link, muted, rule, titleLink } from "@/lib/styles";

interface OpenSourceCardProps {
  name: string;
  description: string;
  repo: string;
  stats?: RepoStats;
  loading?: boolean;
  featured?: boolean;
  status?: "active" | "beta" | "deprecated" | "alpha";
  liveUrl?: string;
}

export function OpenSourceCard({
  name,
  description,
  repo,
  stats,
  loading,
  featured,
  status,
  liveUrl,
}: OpenSourceCardProps) {
  const repoUrl = `https://github.com/${repo}`;

  return (
    <li className={`flex flex-col gap-0.5 border-b py-3 ${rule}`}>
      <h3 className="text-xl leading-snug">
        <ExternalLink href={repoUrl} className={titleLink}>
          {name}
        </ExternalLink>
        {featured && <span className={`text-sm ${muted}`}> · featured</span>}
        {status && status !== "active" && (
          <span className={`text-sm ${muted}`}> · {status}</span>
        )}
      </h3>
      <p className={`text-sm ${muted}`}>{description}</p>

      {/* Stats row */}
      <div
        className={`flex min-h-5 flex-wrap items-center gap-3 text-xs ${muted}`}
      >
        {liveUrl && (
          <ExternalLink href={liveUrl} className={link}>
            Visit
          </ExternalLink>
        )}
        {!loading && stats && !stats.error ? (
          <>
            {stats.language && (
              <span className="flex items-center gap-1">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: getLanguageColor(stats.language) }}
                />
                {stats.language}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Star className="size-3" />
              {stats.stars}
            </span>
            {stats.forks > 0 && (
              <span className="flex items-center gap-1">
                <GitFork className="size-3" />
                {stats.forks}
              </span>
            )}
          </>
        ) : null}
      </div>
    </li>
  );
}
