// icon has to exist in components/ui/tech-icon.tsx

export type TechIconKey =
  | "javascript"
  | "typescript"
  | "python"
  | "kotlin"
  | "lua"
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
      { name: "Lua", icon: "lua" },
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
