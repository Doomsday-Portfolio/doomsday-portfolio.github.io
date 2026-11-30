// timeline is hidden while this list is empty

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
