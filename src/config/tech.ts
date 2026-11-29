/**
 * Tech stack - edit freely. Only names and categories are listed;
 * no experience levels are shown on purpose.
 *
 * `icon` must be a key of the icon map in `src/components/ui/tech-icon.tsx`.
 */

export type TechIconKey =
  | "javascript"
  | "typescript"
  | "python"
  | "kotlin"
  | "go"
  | "rust"
  | "java"
  | "csharp"
  | "sqlite"
  | "react"
  | "nextjs"
  | "tailwind"
  | "nodejs"
  | "postgresql"
  | "supabase"
  | "git"
  | "github"
  | "docker"
  | "vscode";

export interface TechItem {
  name: string;
  icon: TechIconKey;
}

export interface TechCategory {
  title: string;
  items: TechItem[];
}

export const techStack: TechCategory[] = [
  {
    title: "Languages",
    items: [
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Python", icon: "python" },
      { name: "Go", icon: "go" },
      { name: "Rust", icon: "rust" },
      { name: "Java", icon: "java" },
      { name: "C#", icon: "csharp" },
      { name: "Kotlin", icon: "kotlin" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "Backend & Database",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Supabase", icon: "supabase" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Docker", icon: "docker" },
      { name: "VS Code", icon: "vscode" },
    ],
  },
];
