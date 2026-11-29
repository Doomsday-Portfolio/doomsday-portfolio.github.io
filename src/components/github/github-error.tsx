"use client";

import { AlertTriangle, RotateCw, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { GitHubErrorCode } from "@/lib/github";
import { cn } from "@/lib/utils";

const HINTS: Partial<Record<GitHubErrorCode, string>> = {
  invalid_username: "Set NEXT_PUBLIC_GITHUB_USERNAME in .env.local or githubUsername in src/config/site.ts.",
  not_found: "Check that the configured GitHub username is correct.",
  rate_limited: "Add a GITHUB_TOKEN to .env.local to raise the API limit.",
};

export function GitHubError({ code, message, username }: { code: GitHubErrorCode; message: string; username: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const configIssue = code === "invalid_username";
  const Icon = configIssue ? Settings : AlertTriangle;

  return (
    <div role="alert" className="glass flex flex-col items-start gap-4 rounded-2xl p-8 sm:flex-row sm:items-center">
      <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-full border", configIssue ? "border-accent/30 text-accent" : "border-amber-400/30 text-amber-300")}>
        <Icon size={18} aria-hidden="true" />
      </span>
      <div className="flex-1">
        <p className="font-medium text-fg">{configIssue ? "GitHub is not configured yet" : "Couldn't load GitHub data"}</p>
        <p className="mt-1 text-sm text-muted">
          {message}
          {HINTS[code] && <span className="block text-subtle">{HINTS[code]}</span>}
        </p>
      </div>
      {!configIssue && (
        <button
          type="button"
          onClick={() => startTransition(() => router.refresh())}
          disabled={pending}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm text-fg transition-colors hover:border-line-strong hover:bg-white/5 disabled:opacity-60"
          aria-label={`Retry loading GitHub data for ${username}`}
        >
          <RotateCw size={14} className={cn(pending && "animate-spin")} aria-hidden="true" />
          Retry
        </button>
      )}
    </div>
  );
}
