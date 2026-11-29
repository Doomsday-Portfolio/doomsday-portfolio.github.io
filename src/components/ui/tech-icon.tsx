import {
  siDocker,
  siGit,
  siGithub,
  siJavascript,
  siKotlin,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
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

/** Brand colors that are too dark on a black background get lifted to white. */
const DARK_BRANDS = new Set<TechIconKey>(["nextjs", "github"]);

export function techColor(key: TechIconKey): string {
  if (key === "vscode") return "#3B9BEA";
  if (DARK_BRANDS.has(key)) return "#FFFFFF";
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
