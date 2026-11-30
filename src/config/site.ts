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
  age: 17,
  startedCodingAt: 9,
  /** Shown in the profile card and the "right now" box. */
  learning: ["Kotlin", "HTML"],
  /** Extra numbers for the stats strip. Only put real numbers here. */
  stats: [{ value: "1.8k", label: "mod downloads on Modrinth" }],

  /** Short intro under the name. */
  description:
    "I'm 17, from Germany and still in school. I mostly build small tools and apps that let people set things up the way they like.",

  /** Set to false to hide the "open to new projects" line. */
  available: true,

  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "triagesouth",
  /** Public repos that should not show up in the repo list (the profile README repo has no code). */
  githubHiddenRepos: ["Doomsday"] as string[],

  discord: "triagesouth",

  /** Public URL of the deployed site (SEO / OpenGraph). */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  about: [
    "I started coding when I was 9 with some basic Python. I kept seeing cool programs other people made and wanted to be able to do that too, so I just kept going.",
    "Most of what I build are small tools and utilities, stuff that lets people customize things to their liking. MyAndroid started because I was bored and turned into a launcher other people can use to make their phone their own.",
    "Right now I'm getting really comfortable with HTML and learning Kotlin so I can build apps for Android and Apple devices. Besides that it's school and a bunch of other hobbies.",
  ],
  interests: ["small tools", "Android apps", "customization", "websites"],
};

export const githubUrl = `https://github.com/${siteConfig.githubUsername}`;
export const repoUrl = `${githubUrl}/portfolio`;
