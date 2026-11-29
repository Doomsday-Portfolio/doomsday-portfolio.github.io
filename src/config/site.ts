/**
 * ─────────────────────────────────────────────────────────────
 *  Central site configuration
 * ─────────────────────────────────────────────────────────────
 *  Everything personal lives here. Values wrapped in [brackets]
 *  are PLACEHOLDERS and are rendered with a visible "placeholder"
 *  marker until you replace them.
 *
 *  The GitHub username can also be set via the
 *  NEXT_PUBLIC_GITHUB_USERNAME environment variable (takes precedence).
 *  It is not a secret — the optional GITHUB_TOKEN stays server-only.
 */

export type Availability = "available" | "limited" | "unavailable";

export const siteConfig = {
  /** Your name, shown large in the hero. */
  name: "Doomsday",
  /** Short name / initials for the logo. */
  initials: "D",
  /** Main headline in the hero. */
  headline: "Building Digital Experiences.",
  /** One or two sentences describing you as a developer. */
  description:
    "Developer from Germany. I build web apps, backends, scripts and lately an Android launcher, mostly because I want to know how things work.",
  /** Roles in the hero (rotates when there is more than one). */
  roles: ["Full-Stack Developer"],
  /** Location (optional, set to "" to hide). */
  location: "Germany" as string,

  availability: {
    status: "available" as Availability,
    label: "Open to new projects",
  },

  /** GitHub username — the whole GitHub section is driven by this. */
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "triagesouth",
  /** Public repos that should not appear in the repository list. */
  githubHiddenRepos: ["Finanzamtangestellte"] as string[],

  contact: {
    /** Discord username — shown with a copy button. */
    discord: "triagesouth",
  },

  /** Public URL of the deployed site (used for SEO / OpenGraph). */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  about: {
    intro:
      "I'm Doomsday, a developer from Germany. Most of my projects start as a small idea and end up keeping me busy for weeks. Right now that's MyAndroid, a launcher for Android written in Kotlin.",
    passion:
      "I like knowing what happens under the hood, so I often build things from scratch instead of grabbing the next library. Web apps, APIs, little tools and scripts, sometimes an app for my own phone. If a tool I use every day annoys me, chances are I'll try to write my own version of it.",
    approach: [
      { title: "Ship first, polish after", text: "A working version beats a perfect plan. I get something running early and clean it up from there." },
      { title: "Keep it simple", text: "Few dependencies, readable code and nothing I couldn't explain to someone else." },
      { title: "Use what I build", text: "Most of my projects are things I use myself. That's the quickest way to find out what's broken." },
    ],
    interests: ["Backend & APIs", "Automation & scripting", "Android apps", "Web apps"],
  },
} as const;

/** True when a config value is still an unreplaced [placeholder]. */
export function isPlaceholder(value: string): boolean {
  return /^\[.*\]$/.test(value.trim());
}

/** Strips the [brackets] from a placeholder for display. */
export function display(value: string): string {
  return isPlaceholder(value) ? value.trim().slice(1, -1) : value;
}

export const githubConfigured = !isPlaceholder(siteConfig.githubUsername);
export const githubUrl = githubConfigured ? `https://github.com/${siteConfig.githubUsername}` : "https://github.com";
