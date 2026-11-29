import Image from "next/image";
import { connection } from "next/server";
import { ArrowUpRight, BookMarked, GitFork, Star, Users } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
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

function RepoCard({ repo, now }: { repo: GitHubRepo; now: number }) {
  return (
    <SpotlightCard className="group relative flex h-full flex-col p-5 transition-transform duration-300 hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <h4 className="flex min-w-0 items-center gap-2 font-mono text-sm font-medium text-fg">
          <BookMarked size={14} className="shrink-0 text-subtle" aria-hidden="true" />
          <a href={repo.htmlUrl} target="_blank" rel="noopener noreferrer" className="truncate after:absolute after:inset-0">
            {repo.name}
          </a>
        </h4>
        <ArrowUpRight size={16} className="shrink-0 text-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" aria-hidden="true" />
      </div>
      <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">
        {repo.description ?? <span className="text-subtle italic">No description</span>}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-subtle">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: languageColor(repo.language) }} aria-hidden="true" />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1" aria-label={`${repo.stars} stars`}>
          <Star size={12} aria-hidden="true" /> {formatNumber(repo.stars)}
        </span>
        <span className="flex items-center gap-1" aria-label={`${repo.forks} forks`}>
          <GitFork size={12} aria-hidden="true" /> {formatNumber(repo.forks)}
        </span>
        <time dateTime={repo.updatedAt} className="ml-auto">
          Updated {formatRelative(repo.updatedAt, now)}
        </time>
      </div>
    </SpotlightCard>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface/60 px-5 py-4">
      <dt className="text-xs text-subtle">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold tracking-tight text-fg tabular-nums">{value}</dd>
    </div>
  );
}

export async function GitHubContent({ username }: { username: string }) {
  // Render at request time (from cache) so errors are never baked into the static shell.
  const now = await requestTime();
  const result = await getGitHubData(username);
  if (!result.ok) return <GitHubError code={result.code} message={result.message} username={username} />;

  const { profile, repos, stats, contributions } = result.data;
  const hidden = new Set(siteConfig.githubHiddenRepos.map((r) => r.toLowerCase()));
  const visibleRepos = repos.filter((r) => !hidden.has(r.name.toLowerCase()));
  const topRepos = [...visibleRepos]
    .sort((a, b) => b.stars - a.stars || +new Date(b.updatedAt) - +new Date(a.updatedAt))
    .slice(0, MAX_REPOS);
  const languageTotal = stats.languages.reduce((s, l) => s + l.count, 0);

  return (
    <div className="space-y-6">
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          {/* Profile */}
          <SpotlightCard className="p-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Image
                  src={profile.avatarUrl}
                  alt={`${profile.login} avatar`}
                  width={64}
                  height={64}
                  className="rounded-full ring-1 ring-line-strong"
                />
                <span className="absolute -right-1 -bottom-1 grid h-6 w-6 place-items-center rounded-full border border-line bg-surface text-fg">
                  <GithubIcon size={12} />
                </span>
              </div>
              <div className="min-w-0">
                {profile.name && <p className="truncate font-medium text-fg">{profile.name}</p>}
                <a href={profile.htmlUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-muted hover:text-accent">
                  @{profile.login}
                </a>
              </div>
            </div>
            {profile.bio && <p className="mt-4 text-sm leading-relaxed text-muted">{profile.bio}</p>}
            <p className="mt-4 flex items-center gap-1.5 text-xs text-subtle">
              <Users size={12} aria-hidden="true" />
              <span className="text-muted">{formatNumber(profile.followers)}</span> followers ·
              <span className="text-muted">{formatNumber(profile.following)}</span> following
            </p>

            {stats.languages.length > 0 && (
              <div className="mt-6">
                <p className="mb-2.5 font-mono text-[10px] tracking-[0.2em] text-subtle uppercase">Top languages · by repo</p>
                <div className="flex h-1.5 overflow-hidden rounded-full bg-white/5" aria-hidden="true">
                  {stats.languages.map((l) => (
                    <span key={l.name} style={{ width: `${(l.count / languageTotal) * 100}%`, background: languageColor(l.name) }} />
                  ))}
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-muted">
                  {stats.languages.map((l) => (
                    <li key={l.name} className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: languageColor(l.name) }} aria-hidden="true" />
                      {l.name} <span className="text-subtle">{Math.round((l.count / languageTotal) * 100)}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </SpotlightCard>

          {/* Stats + graph */}
          <div className="flex min-w-0 flex-col gap-6">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              <Stat label="Public repos" value={formatNumber(profile.publicRepos)} />
              <Stat label="Stars earned" value={formatNumber(stats.totalStars)} />
              <Stat label="Forks" value={formatNumber(stats.totalForks)} />
              <Stat label="On GitHub since" value={profile.createdAt.slice(0, 4)} />
            </dl>
            <SpotlightCard className="flex-1 p-6">
              {contributions ? (
                <ContributionGraph calendar={contributions} profileUrl={profile.htmlUrl} />
              ) : (
                <p className="text-sm text-muted">
                  Contribution graph is currently unavailable.{" "}
                  <a href={profile.htmlUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                    View it on GitHub ↗
                  </a>
                </p>
              )}
            </SpotlightCard>
          </div>
        </div>
      </Reveal>

      {/* Repositories */}
      {topRepos.length > 0 ? (
        <div>
          <div className="mb-4 flex items-baseline justify-between">
            <h3 className="font-mono text-xs tracking-[0.2em] text-subtle uppercase">Public repositories</h3>
            <a href={`${profile.htmlUrl}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-fg">
              View on GitHub →
            </a>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topRepos.map((repo, i) => (
              <li key={repo.name}>
                <Reveal delay={i * 0.05} className="h-full">
                  <RepoCard repo={repo} now={now} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-sm text-muted">No public repositories yet.</p>
      )}
    </div>
  );
}
