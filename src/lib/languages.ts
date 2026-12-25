// Colours for programming languages, shared by /portfolio and /open-source.

// GitHub linguist language colors
export const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Ruby: "#cc342d",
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
  LaTex: "#3D6117",
  "Node.js": "#f1e05a",
  "Next.js": "#3178c6",
};

export function getLanguageColor(language: string | null): string {
  if (!language) return "#4c6b57"; // Site green fallback
  return languageColors[language] || "#4c6b57"; // Site green fallback
}

// The first tag of a project that is a language, if one is.
export function primaryLanguage(tags: string[] = []): string | undefined {
  return tags.find((tag) => tag in languageColors);
}
