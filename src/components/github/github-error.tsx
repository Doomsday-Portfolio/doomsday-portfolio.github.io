"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { GitHubErrorCode } from "@/lib/github";

const HINTS: Partial<Record<GitHubErrorCode, string>> = {
  invalid_username: "Set the GitHub username in src/config/site.ts.",
  not_found: "Check that the GitHub username is right.",
  rate_limited: "GitHub's rate limit was hit. Adding a GITHUB_TOKEN helps.",
};

export function GitHubError({ code, message }: { code: GitHubErrorCode; message: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div role="alert" className="text-muted">
      <p>Couldn&apos;t load GitHub data right now ({message.toLowerCase().replace(/\.$/, "")}).</p>
      {HINTS[code] && <p className="mt-1 text-sm text-subtle">{HINTS[code]}</p>}
      {code !== "invalid_username" && (
        <button
          type="button"
          onClick={() => startTransition(() => router.refresh())}
          disabled={pending}
          className="mt-3 font-mono text-sm text-fg underline decoration-subtle underline-offset-4 hover:decoration-accent disabled:opacity-50"
        >
          {pending ? "retrying..." : "try again"}
        </button>
      )}
    </div>
  );
}
