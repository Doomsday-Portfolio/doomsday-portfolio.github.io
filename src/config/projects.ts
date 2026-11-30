/**
 * Projects shown on the site, in this order.
 * `image` is a path inside /public, `details` adds a page at /projects/[slug].
 */

export interface Project {
  slug: string;
  name: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  /** Text for the live link, "live" by default. */
  liveLabel?: string;
  image?: string;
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
      "Android launcher that lets you make your phone look however you want. iPhone-style home screen, themes, a Control Center and widgets, no root needed.",
    tech: ["Kotlin", "Jetpack Compose", "Android"],
    githubUrl: "https://github.com/triagesouth/MyAndroid",
    details: {
      problem:
        "Honestly I was bored. But I also liked the idea of giving people a simple way to customize their phone without rooting it or installing five different apps that don't work together.",
      solution:
        "It replaces your home screen and puts everything in one app: the launcher, themes, a swipe-down Control Center and widgets. Built with Kotlin and Jetpack Compose.",
      highlights: [
        "Home pages with folders (just drag one app onto another), a dock, search and an A-Z list",
        "11 themes plus an editor with live preview, you can export and share your own",
        "One-tap looks like iPhone, Glass, OLED or Neon",
        "Icon packs, tinted or white icons, rename any app or give it a different icon",
        "Control Center with music, toggles, brightness and volume",
        "Widgets for weather, calendar, battery, alarms, storage and world clock",
        "Backup and restore in one file, works in German and English",
        "No account, no tracking, no ads",
      ],
    },
  },
  {
    slug: "cctl-tiertagger",
    name: "CCTL Tiertagger",
    description:
      "Minecraft mod that shows players' PvP tiers right above their nametag, pulled live from CCTiers. About 1.8k downloads on Modrinth.",
    tech: ["Java", "Fabric", "Minecraft"],
    liveUrl: "https://modrinth.com/mod/cctl-tiertagger",
    liveLabel: "modrinth",
    details: {
      problem:
        "In PvP you want to know who you're up against. Looking up every player's tier on a website mid-game isn't really an option.",
      solution:
        "The mod fetches the rankings from CCTiers and puts them straight into the game, above each player's nametag. It's the official tier display mod for CCTiers.",
      highlights: [
        "Tiers above nametags, live from CCTiers, optionally with MC Tiers and Sub Tiers",
        "Detects the current gamemode and shows the matching ranking",
        "Sword, Crystal, NethPot, Potion, Mace, UHC, Axe, SMP and more",
        "Player search with tiers, peaks, region, points and global rank",
        "Custom layouts, icons, colors and presets",
        "Runs on Fabric for Minecraft 1.21 up to 26.3",
      ],
    },
  },
  {
    slug: "pulse",
    name: "Pulse",
    description:
      "Keeps an eye on websites and servers and pings you on Discord when something goes down.",
    tech: ["Rust", "TypeScript", "Python", "C#", "SQLite"],
    githubUrl: "https://github.com/triagesouth/pulse",
    image: "/projects/pulse.png",
    details: {
      problem:
        "Most uptime monitors are either paid or way too much setup if you just want to watch a couple of sites.",
      solution:
        "Pulse is one Rust program and a SQLite file. It runs the checks and serves a small dashboard. There's also a Python command line tool and a little Windows tray app written in C#.",
      highlights: [
        "Checks websites (status code, and optionally if a word is on the page) and open ports",
        "Only counts something as down after two failed checks, so one hiccup doesn't spam you",
        "Discord message when something goes down and when it's back",
        "Dashboard with uptime bars, response times and past outages",
        "Tray icon that turns red when something's down",
      ],
    },
  },
  {
    slug: "snip",
    name: "snip",
    description:
      "Link shortener with click stats. Go for the server, most of the logic is written in SQL inside PostgreSQL.",
    tech: ["Go", "PostgreSQL", "PL/pgSQL", "Python", "Java"],
    githubUrl: "https://github.com/triagesouth/snip",
    image: "/projects/snip.png",
    details: {
      problem:
        "Short links look simple, but counting clicks right when lots come in at the same time, or stopping a link after exactly 100 clicks, is harder than it sounds.",
      solution:
        "The rules live in the database, so every click is a single query that checks the link and counts it. The Go server just handles the web part. There's a Python tool to create links from the terminal and a Java program to throw a lot of traffic at it.",
      highlights: [
        "Links can expire or stop after a number of clicks, and the limit holds even with 200 requests at once",
        "Clicks per day, unique visitors and where people came from",
        "Doesn't store IP addresses",
        "Pick your own short code or get a random one",
      ],
    },
  },
  {
    slug: "taskify",
    name: "Taskify",
    description:
      "Small task manager for Windows. Shows what's eating your CPU and RAM and lets you close it in one click.",
    tech: ["C#", "WPF", ".NET"],
    githubUrl: "https://github.com/triagesouth/taskify",
    image: "/projects/taskify.png",
    details: {
      problem:
        "Most of the time I open Task Manager for one thing: see what's slowing the PC down and close it. The normal one has way more than that.",
      solution:
        "Taskify only shows what you need: live graphs for CPU, RAM and disk, and a list of everything running, sorted by CPU.",
      highlights: [
        "Live graphs for the last minute",
        "Search processes by name",
        "End a process with one click",
        "Closing the window keeps it in the tray",
      ],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
