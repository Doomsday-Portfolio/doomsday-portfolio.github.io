// image = path in /public, details = gets its own page

export interface Project {
  slug: string;
  name: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  // default "live"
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
    image: "/projects/cctl-tiertagger.png",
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
    slug: "crystalkit",
    name: "crystalkit",
    description:
      "Client mod for crystal and anchor PvP with 12 tweaks you can switch on and off. Works on Minecraft 1.21 up to 26.3.",
    tech: ["Java", "Fabric", "Mixin", "Gradle"],
    githubUrl: "https://github.com/triagesouth/crystalkit",
    image: "/projects/crystalkit.png",
    details: {
      problem:
        "For crystal PvP you usually end up with five different mods for small things, each only for some versions, and crystal spam still kills your fps.",
      solution:
        "One mod with all of it, for 17 Minecraft versions from one code base. Most code is shared, only a few small classes differ per version. Nothing plays for you, it only changes what you see.",
      highlights: [
        "Hit crystals and blown up anchors disappear right away instead of waiting for the server",
        "Totem pop counter in chat or above the hotbar",
        "Counters for totems, crystals, anchors, glowstone and more next to the hotbar",
        "Lower or no fire overlay, smaller or no totem animation",
        "Caps explosion particles so crystal spam doesn't eat your fps",
        "Tested in the real game with Fabric's client gametests",
      ],
    },
  },
  {
    slug: "modsync",
    name: "modsync",
    description:
      "Command line tool that keeps a Minecraft mods folder up to date. Installs mods from Modrinth together with every mod they need.",
    tech: ["Java", "Gradle", "Modrinth API"],
    githubUrl: "https://github.com/triagesouth/modsync",
    image: "/projects/modsync.png",
    details: {
      problem:
        "Updating mods by hand means opening every mod page, checking if there's a version for your Minecraft version, downloading it and hoping you didn't forget a library it needs.",
      solution:
        "modsync reads the mods you already have, looks them up on Modrinth by their file hash and does the rest: updates, dependencies, removing. Everything it changes gets backed up first.",
      highlights: [
        "Recognizes mods you already have, even ones you downloaded yourself",
        "Pulls in required mods automatically and warns about mods that don't work together",
        "Stays on stable versions unless you ask for betas",
        "Checks every download against its hash before replacing anything",
        "Won't remove a mod that another mod still needs",
        "Works with Fabric, Quilt, Forge and NeoForge",
      ],
    },
  },
  {
    slug: "tabinfo",
    name: "TabInfo",
    description:
      "Server side Fabric mod that shows TPS, MSPT and everyone's ping in the tab list. Players don't need to install anything.",
    tech: ["Java", "Fabric", "Mixin", "Minecraft"],
    githubUrl: "https://github.com/triagesouth/tabinfo",
    details: {
      problem:
        "When a server lags, players ask if it's them or the server. Normally only someone with console access can check.",
      solution:
        "The mod measures the tick rate itself and writes it into the tab list header and footer, next to a ping in ms for every player. Header, footer and colors are all in one config file.",
      highlights: [
        "TPS over 5 seconds, 1, 5 and 15 minutes from one ring buffer",
        "Numbers turn yellow or red when things get slow",
        "Color codes, hex colors and placeholders in the config",
        "/tps for everyone, /tabinfo reload for ops",
        "Ping next to names with a mixin, no client mod needed",
      ],
    },
  },
  {
    slug: "spikelog",
    name: "spikelog",
    description:
      "Server mod that catches lag spikes and writes down what caused them, even when nobody was watching.",
    tech: ["Java", "Fabric", "Minecraft"],
    githubUrl: "https://github.com/triagesouth/spikelog",
    details: {
      problem:
        "Lag spikes are random. By the time you start a profiler it's over, and players just say \"the server lagged\".",
      solution:
        "When a tick gets slow, the mod checks every few ms what the server thread is doing. After the tick it saves a short report and tells ops in chat.",
      highlights: [
        "Says what it was: saving chunks, worldgen, pathfinding, hoppers, redstone and more",
        "Names the mod if a mod caused it",
        "Writes a report even if the server freezes completely",
        "Normal ticks are never sampled, so it costs basically nothing",
      ],
    },
  },
  {
    slug: "chunkcap",
    name: "chunkcap",
    description:
      "Server mod that limits how many mobs can be in one chunk, so big farms can't lag the server.",
    tech: ["Java", "Fabric", "Mixin", "Minecraft"],
    githubUrl: "https://github.com/triagesouth/chunkcap",
    details: {
      problem:
        "A few players with huge chicken or cow farms can drag the whole server down.",
      solution:
        "Once a chunk is full, new mobs can't spawn or breed there anymore. Mobs that are already there stay, nothing gets deleted.",
      highlights: [
        "Limit per mob type and for all mobs together",
        "Own limits for single mobs, named mobs always get through",
        "/chunkcap top shows where the farms are",
        "Counts each chunk once per tick, not once per spawn",
      ],
    },
  },
  {
    slug: "ccpm",
    name: "ccpm",
    description:
      "Package manager for ComputerCraft computers in Minecraft. Install Lua programs and libraries with one command, dependencies included.",
    tech: ["Lua", "ComputerCraft", "JSON"],
    githubUrl: "https://github.com/triagesouth/ccpm",
    image: "/projects/ccpm.png",
    details: {
      problem:
        "Sharing programs between ComputerCraft computers usually means copying pastebin codes around, and nothing keeps track of versions or what a program needs to run.",
      solution:
        "ccpm downloads a package list from GitHub, works out which versions fit together and installs them. It's a single Lua file you get with one wget command in game.",
      highlights: [
        "Version ranges like npm (^1.2, ~1.0, >=1.0 <2.0)",
        "Dependency solver that backs up and tries older versions when there's a conflict",
        "Checks size and checksum of every download, nothing gets written if one fails",
        "Removes dependencies nobody needs anymore",
        "Own JSON parser and checksum since ComputerCraft doesn't have them",
        "Tests run outside of Minecraft on Lua 5.2 to 5.4",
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
