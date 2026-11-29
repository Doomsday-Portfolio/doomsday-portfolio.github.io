/**
 * Everything personal on the site lives here.
 *
 * The GitHub username can also be set with NEXT_PUBLIC_GITHUB_USERNAME.
 * It's not a secret, the optional GITHUB_TOKEN stays on the server.
 */

export const siteConfig = {
  name: "Doomsday",
  role: "Full-Stack Developer",
  location: "Germany",

  /** Short intro under the name. */
  description:
    "Developer from Germany. I build web apps, backends, scripts and lately an Android launcher, mostly because I want to know how things work.",

  /** Set to false to hide the "open to new projects" line. */
  available: true,

  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "triagesouth",
  /** Public repos that should not show up in the repo list (the profile README repo has no code). */
  githubHiddenRepos: ["Doomsday"] as string[],

  discord: "triagesouth",

  /** Public URL of the deployed site (SEO / OpenGraph). */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  about: [
    "I'm Doomsday, a developer from Germany. Most of my projects start as a small idea and end up keeping me busy for weeks. Right now that's MyAndroid, a launcher for Android written in Kotlin.",
    "I like knowing what happens under the hood, so I often build things from scratch instead of grabbing the next library. Web apps, APIs, little tools and scripts, sometimes an app for my own phone.",
  ],
  interests: ["backend & APIs", "automation", "Android apps", "web apps"],
};

export const githubUrl = `https://github.com/${siteConfig.githubUsername}`;
export const repoUrl = `${githubUrl}/portfolio`;
