/**
 * Experience timeline - only add real entries.
 * While this list is empty, the section and its nav link are hidden.
 *
 * Example:
 * { kind: "work", title: "Developer", organization: "Company", period: "2025 - Present", description: "..." }
 */

export type ExperienceKind = "work" | "education" | "certificate" | "opensource" | "milestone";

export interface ExperienceEntry {
  kind: ExperienceKind;
  title: string;
  organization: string;
  period: string;
  description?: string;
  url?: string;
  placeholder?: boolean;
}

export const experience: ExperienceEntry[] = [];
