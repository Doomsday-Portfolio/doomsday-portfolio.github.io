import {
  siDocker,
  siDotnet,
  siGit,
  siGithub,
  siGo,
  siJavascript,
  siKotlin,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siRust,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import { Code2 } from "lucide-react";
import type { TechIconKey } from "@/config/tech";

const icons: Record<Exclude<TechIconKey, "vscode">, SimpleIcon> = {
  javascript: siJavascript,
  typescript: siTypescript,
  python: siPython,
  kotlin: siKotlin,
  go: siGo,
  rust: siRust,
  java: siOpenjdk,
  csharp: siDotnet,
  sqlite: siSqlite,
  react: siReact,
  nextjs: siNextdotjs,
  tailwind: siTailwindcss,
  nodejs: siNodedotjs,
  postgresql: siPostgresql,
  supabase: siSupabase,
  git: siGit,
  github: siGithub,
  docker: siDocker,
};

/** Brand colors that are too dark on a black background get lifted to white or a lighter tint. */
const DARK_BRANDS = new Set<TechIconKey>(["nextjs", "github", "rust", "java"]);
const LIGHTER: Partial<Record<TechIconKey, string>> = { sqlite: "#4FA3D1", csharp: "#9B7BE8" };

export function techColor(key: TechIconKey): string {
  if (key === "vscode") return "#3B9BEA";
  if (DARK_BRANDS.has(key)) return "#FFFFFF";
  const lighter = LIGHTER[key];
  if (lighter) return lighter;
  return `#${icons[key].hex}`;
}

export function TechIcon({ icon, size = 22 }: { icon: TechIconKey; size?: number }) {
  if (icon === "vscode") return <Code2 size={size} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={icons[icon].path} />
    </svg>
  );
}
