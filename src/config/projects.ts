/**
 * Projects — only real work.
 *
 * - `image` is a path inside /public (e.g. "/projects/my-app.png").
 *   Without an image, a generated abstract preview is shown — it is
 *   labelled "No screenshot" so it can't be mistaken for a real one.
 * - `details` enables a detail page at /projects/[slug].
 * - `placeholder: true` renders a visible "Placeholder" badge.
 */

export interface Project {
  slug: string;
  name: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  featured?: boolean;
  placeholder?: boolean;
  details?: {
    problem: string;
    solution: string;
    highlights: string[];
  };
}

export const projects: Project[] = [
  {
    slug: "myandroid",
    name: "MyAndroid",
    description:
      "A modular Android launcher and customization app. iPhone-style home screen, themes, a Control Center and widgets. No root needed.",
    tech: ["Kotlin", "Jetpack Compose", "Android", "Open-Meteo API"],
    githubUrl: "https://github.com/triagesouth/MyAndroid",
    featured: true,
    details: {
      problem:
        "Stock launchers only let you change so much. Most deeper customization on Android either needs root or means juggling several apps that don't really fit together.",
      solution:
        "MyAndroid is a single app that replaces the home screen. It's written in Kotlin with Jetpack Compose and bundles the launcher, a theme engine, a swipe-down Control Center and widgets, all running as a normal app without root.",
      highlights: [
        "Home pages with folders (drag one app onto another), dock, search and an A–Z list",
        "Theme engine with 11 built-in themes, a live-preview editor and JSON import/export",
        "Ready-made looks like iPhone, Glass, OLED and Neon in one tap",
        "Icon packs, tinted or white icons, custom names and icons per app",
        "Control Center with music, toggles, brightness and volume sliders",
        "Widgets for weather (Open-Meteo), calendar, battery, alarm, storage and world clock",
        "Backup and restore of everything in one file, German and English UI",
        "No account, no tracking, no ads",
      ],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
