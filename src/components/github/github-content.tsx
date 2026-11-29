import Image from "next/image";
import { connection } from "next/server";
import { siteConfig } from "@/config/site";
import { getGitHubData, type GitHubRepo } from "@/lib/github";
import { languageColor } from "@/lib/language-colors";
import { formatNumber, formatRelative } from "@/lib/utils";
import { ContributionGraph } from "./contribution-graph";
import { GitHubError } from "./github-error";

const MAX_REPOS = 6;

/** Opts out of prerendering and returns the current request time. */
async function requestTime(): Promise<number> {
  await connection();
  return Date.now();
}

function RepoRow({ repo, now }: { repo: GitHubRepo; now: number }) {
  return (
    <li className="py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <a href={repo.htmlUrl} target="_blank" rel="noopener noreferrer" className="font-mono hover:text-accent">
          {repo.name}
        </a>
        <span className="flex gap-4 font-mono text-xs text-subtle">
          {repo.language && (
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: languageColor(repo.language) }} aria-hidden="true" />
              {repo.language}
            </span>
          )}
          {repo.stars > 0 && <span>★ {formatNumber(repo.stars)}</span>}
          <time dateTime={repo.updatedAt}>{formatRelative(repo.updatedAt, now)}</time>
        </span>
      </div>
      {repo.description && <p className="mt-1 text-sm text-muted">{repo.description}</p>}
    </li>
  );
}

export async function GitHubContent({ username }: { username: string }) {
  // Rendered per request (from the cache), so a failed fetch is never baked into the page.
  const now = await requestTime();
  const result = await getGitHubData(username);
  if (!result.ok) return <GitHubError code={result.code} message={result.message} />;

  const { profile, repos, stats, contributions } = result.data;
  const hidden = new Set(siteConfig.githubHiddenRepos.map((r) => r.toLowerCase()));
  const shown = repos
    .filter((r) => !hidden.has(r.name.toLowerCase()))
    .sort((a, b) => b.stars - a.stars || +new Date(b.updatedAt) - +new Date(a.updatedAt))
    .slice(0, MAX_REPOS);

  const facts = [
    `${profile.publicRepos} public repos`,
    stats.totalStars > 0 && `${formatNumber(stats.totalStars)} stars`,
    `on GitHub since ${profile.createdAt.slice(0, 4)}`,
    stats.languages.length > 0 && `mostly ${stats.languages.slice(0, 3).map((l) => l.name).join(", ")}`,
  ].filter(Boolean);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Image src={profile.avatarUrl} alt="" width={40} height={40} className="rounded-full" />
        <div>
          <a href={profile.htmlUrl} target="_blank" rel="noopener noreferrer" className="font-mono hover:text-accent">
            @{profile.login}
          </a>
          <p className="text-sm text-muted">{facts.join(" · ")}</p>
        </div>
      </div>

      {contributions && <ContributionGraph calendar={contributions} />}

      {shown.length > 0 && (
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {shown.map((repo) => (
              <RepoRow key={repo.name} repo={repo} now={now} />
            ))}
          </ul>
          <a
            href={`${profile.htmlUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block font-mono text-xs text-subtle hover:text-fg"
          >
            all repos on GitHub ↗
          </a>
        </div>
      )}
    </div>
  );
}
