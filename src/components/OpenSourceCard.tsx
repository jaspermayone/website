"use client";

import { Star, GitFork } from "lucide-react";
import ExternalLink from "@/components/ExternalLink";
import { RepoStats } from "@/lib/types";
import { link, muted, rule, titleLink } from "@/lib/styles";

// GitHub linguist language colors
const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Ruby: "#701516",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  HTML: "#e34c26",
  CSS: "#663399",
  Shell: "#89e051",
  Lua: "#000080",
  Dart: "#00B4AB",
  Scala: "#c22d40",
  Elixir: "#6e4a7e",
  Haskell: "#5e5086",
  Vue: "#41b883",
  SCSS: "#c6538c",
  Dockerfile: "#384d54",
  Makefile: "#427819",
};

function getLanguageColor(language: string | null): string {
  if (!language) return "#56ba8e"; // Site green fallback
  return languageColors[language] || "#56ba8e"; // Site green fallback
}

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
        {loading ? (
          <span className="animate-pulse">Loading stats…</span>
        ) : stats && !stats.error ? (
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
