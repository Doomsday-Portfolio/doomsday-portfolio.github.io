/**
 * GitHub data layer - runs on the server only.
 *
 * - Public REST API works without a token (60 req/h per IP).
 * - Optional GITHUB_TOKEN (server env, never exposed to the client)
 *   raises the limit and enables the GraphQL contribution calendar.
 * - Results are cached with `use cache` for one hour.
 */
import { cacheLife, cacheTag } from "next/cache";

const API = "https://api.github.com";
const USERNAME_RE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  topics: string[];
}

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;
export interface ContributionDay {
  date: string;
  level: ContributionLevel;
  count: number | null;
}
export interface ContributionCalendar {
  total: number | null;
  weeks: ContributionDay[][];
  source: "graphql" | "public";
}

export interface GitHubData {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  stats: {
    totalStars: number;
    totalForks: number;
    ownRepos: number;
    languages: Array<{ name: string; count: number }>;
  };
  contributions: ContributionCalendar | null;
}

export type GitHubErrorCode = "invalid_username" | "not_found" | "rate_limited" | "network" | "unknown";

export class GitHubError extends Error {
  constructor(
    public code: GitHubErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "GitHubError";
  }
}

export type GitHubResult = { ok: true; data: GitHubData } | { ok: false; code: GitHubErrorCode; message: string };

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-site",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

async function gh<T>(path: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API}${path}`, { headers: headers(), signal: AbortSignal.timeout(10_000) });
  } catch {
    throw new GitHubError("network", "Could not reach the GitHub API.");
  }
  if (res.status === 404) throw new GitHubError("not_found", "GitHub user not found.");
  if (res.status === 403 || res.status === 429) {
    if (res.headers.get("x-ratelimit-remaining") === "0" || res.status === 429) {
      throw new GitHubError("rate_limited", "GitHub API rate limit reached. Please try again later.");
    }
  }
  if (!res.ok) throw new GitHubError("unknown", `GitHub API responded with ${res.status}.`);
  return (await res.json()) as T;
}

interface RawUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface RawRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  topics?: string[];
}

async function fetchAllRepos(username: string): Promise<RawRepo[]> {
  const all: RawRepo[] = [];
  // Up to 300 repos - plenty for a personal portfolio, bounded for rate limits.
  for (let page = 1; page <= 3; page++) {
    const batch = await gh<RawRepo[]>(
      `/users/${username}/repos?type=owner&sort=pushed&per_page=100&page=${page}`,
    );
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all;
}

const LEVELS: Record<string, ContributionLevel> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchContributionsGraphQL(username: string): Promise<ContributionCalendar | null> {
  if (!process.env.GITHUB_TOKEN) return null;
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;
  try {
    const res = await fetch(`${API}/graphql`, {
      method: "POST",
      headers: { ...headers(), "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: { login: username } }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: {
        user?: {
          contributionsCollection: {
            contributionCalendar: {
              totalContributions: number;
              weeks: Array<{ contributionDays: Array<{ date: string; contributionCount: number; contributionLevel: string }> }>;
            };
          };
        } | null;
      };
    };
    const cal = json.data?.user?.contributionsCollection.contributionCalendar;
    if (!cal) return null;
    return {
      total: cal.totalContributions,
      source: "graphql",
      weeks: cal.weeks.map((w) =>
        w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVELS[d.contributionLevel] ?? 0 })),
      ),
    };
  } catch {
    return null;
  }
}

/**
 * Fallback without a token: GitHub's public contribution calendar fragment.
 * This is not a documented API; if the markup changes we simply return null
 * and the UI hides the graph instead of showing wrong data.
 */
async function fetchContributionsPublic(username: string): Promise<ContributionCalendar | null> {
  try {
    const res = await fetch(`https://github.com/users/${username}/contributions`, {
      headers: { "User-Agent": "portfolio-site", Accept: "text/html" },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return null;
    const html = await res.text();
    const days: ContributionDay[] = [];
    for (const [td] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
      const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(td)?.[1];
      const level = /data-level="([0-4])"/.exec(td)?.[1];
      if (date && level) days.push({ date, level: Number(level) as ContributionLevel, count: null });
    }
    if (days.length < 7) return null;
    days.sort((a, b) => a.date.localeCompare(b.date));

    // Group into weeks starting on Sunday, like GitHub does
    const weeks: ContributionDay[][] = [];
    for (const day of days) {
      const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
      if (weekday === 0 || weeks.length === 0) weeks.push([]);
      weeks[weeks.length - 1].push(day);
    }
    const totalMatch = /([\d,]+)\s+contributions?\s+in the last year/i.exec(html);
    return {
      total: totalMatch ? Number(totalMatch[1].replace(/,/g, "")) : null,
      weeks,
      source: "public",
    };
  } catch {
    return null;
  }
}

async function fetchGitHubData(username: string): Promise<GitHubData> {
  "use cache";
  cacheLife("hours");
  cacheTag("github");

  const [user, rawRepos, contributions] = await Promise.all([
    gh<RawUser>(`/users/${username}`),
    fetchAllRepos(username),
    fetchContributionsGraphQL(username).then((c) => c ?? fetchContributionsPublic(username)),
  ]);

  const own = rawRepos.filter((r) => !r.fork);
  const languageCounts = new Map<string, number>();
  for (const r of own) if (r.language) languageCounts.set(r.language, (languageCounts.get(r.language) ?? 0) + 1);

  const repos: GitHubRepo[] = own
    .filter((r) => !r.archived)
    .map((r) => ({
      name: r.name,
      description: r.description,
      htmlUrl: r.html_url,
      homepage: r.homepage || null,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      updatedAt: r.pushed_at || r.updated_at,
      topics: r.topics ?? [],
    }));

  return {
    profile: {
      login: user.login,
      name: user.name,
      avatarUrl: user.avatar_url,
      bio: user.bio,
      htmlUrl: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      createdAt: user.created_at,
    },
    repos,
    stats: {
      totalStars: own.reduce((s, r) => s + r.stargazers_count, 0),
      totalForks: own.reduce((s, r) => s + r.forks_count, 0),
      ownRepos: own.length,
      languages: [...languageCounts.entries()]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 6),
    },
    contributions,
  };
}

/** Safe wrapper: never throws, errors are returned (and not cached). */
export async function getGitHubData(username: string): Promise<GitHubResult> {
  if (!USERNAME_RE.test(username)) {
    return { ok: false, code: "invalid_username", message: "No valid GitHub username configured." };
  }
  try {
    return { ok: true, data: await fetchGitHubData(username) };
  } catch (err) {
    if (err instanceof GitHubError) return { ok: false, code: err.code, message: err.message };
    // Errors crossing the cache boundary may lose their class; recover the code from the name/message.
    const message = err instanceof Error ? err.message : "Unknown error";
    const code: GitHubErrorCode = /rate limit/i.test(message)
      ? "rate_limited"
      : /not found/i.test(message)
        ? "not_found"
        : /reach/i.test(message)
          ? "network"
          : "unknown";
    return { ok: false, code, message };
  }
}
