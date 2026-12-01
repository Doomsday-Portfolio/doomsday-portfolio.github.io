import {
  siDocker,
  siDotnet,
  siGit,
  siGithub,
  siGo,
  siJavascript,
  siKotlin,
  siLua,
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
  lua: siLua,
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

export function TechIcon({ icon, size = 16 }: { icon: TechIconKey; size?: number }) {
  if (icon === "vscode") return <Code2 size={size} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={icons[icon].path} />
    </svg>
  );
}
