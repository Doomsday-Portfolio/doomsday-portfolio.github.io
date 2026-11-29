/**
 * Projects - only real work.
 *
 * - `image` is a path inside /public (e.g. "/projects/my-app.png").
 *   Without an image, a generated abstract preview is shown - it is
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
    slug: "pulse",
    name: "Pulse",
    description:
      "Self-hosted uptime monitor. Checks websites and servers, keeps the history and sends a Discord message when something goes down.",
    tech: ["Rust", "TypeScript", "Python", "C#", "SQLite"],
    githubUrl: "https://github.com/triagesouth/pulse",
    featured: true,
    details: {
      problem:
        "Most monitoring tools are either paid services or big setups with a database server, a queue and a dozen containers. For a few websites and servers that's way too much.",
      solution:
        "Pulse is a single Rust binary with SQLite. It runs the checks, stores the results and serves a REST API plus a dashboard written in TypeScript. On top of that there's a Python CLI for the terminal and scripts, and a small C# tray app for Windows.",
      highlights: [
        "HTTP checks with optional expected status code and keyword, plus TCP port checks",
        "A monitor only counts as down after two failed checks in a row, so single dropped requests don't trigger alerts",
        "Incidents are opened and closed automatically, with Discord alerts for both",
        "Dashboard with 24h uptime bars, response times and incident history",
        "CLI exits with code 1 when something is down, so it works in cron jobs and CI",
        "Windows tray icon that turns red on outages and can start with Windows",
        "Optional API token for write access, old results are cleaned up after 30 days",
      ],
    },
  },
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
        "Home pages with folders (drag one app onto another), dock, search and an A-Z list",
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
  {
    slug: "taskify",
    name: "Taskify",
    description:
      "Lightweight task manager for Windows. Live CPU, memory and disk graphs, a searchable process list and one-click end task.",
    tech: ["C#", "WPF", ".NET", "MVVM"],
    githubUrl: "https://github.com/triagesouth/taskify",
    details: {
      problem:
        "Most of the time you open Task Manager for one thing: see what's using the CPU or memory and close it. The built-in one shows a lot more than that.",
      solution:
        "Taskify is a small WPF app that shows exactly that. It reads Windows performance counters every second, draws the last minute as graphs and lists all processes sorted by CPU usage.",
      highlights: [
        "Live CPU, memory and disk graphs for the last 60 seconds",
        "Process list sorted by CPU, with search by name",
        "End a process with one click",
        "Closing the window keeps it running in the tray",
        "Dark custom window design, built with MVVM",
      ],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
