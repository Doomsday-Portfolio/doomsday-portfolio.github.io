/** Colors for common GitHub languages (subset of github/linguist). */
const COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#663399",
  SCSS: "#c6538c",
  Shell: "#89e051",
  Dockerfile: "#384d54",
  Go: "#00ADD8",
  Rust: "#dea584",
  Java: "#b07219",
  Kotlin: "#A97BFF",
  Swift: "#F05138",
  "C#": "#178600",
  "C++": "#f34b7d",
  C: "#555555",
  PHP: "#4F5D95",
  Ruby: "#701516",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Astro: "#ff5a03",
  MDX: "#fcb32c",
  Jupyter: "#DA5B0B",
  "Jupyter Notebook": "#DA5B0B",
  Lua: "#000080",
  Dart: "#00B4AB",
  PLpgSQL: "#336790",
};

export function languageColor(language: string | null): string {
  if (!language) return "#5c5c68";
  return COLORS[language] ?? `hsl(${[...language].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 0)} 55% 60%)`;
}
