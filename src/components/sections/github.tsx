import { Suspense } from "react";
import { GitHubContent } from "@/components/github/github-content";
import { GitHubSkeleton } from "@/components/github/github-skeleton";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

export function GitHub() {
  return (
    <Section id="github" title="GitHub">
      <Suspense fallback={<GitHubSkeleton />}>
        <GitHubContent username={siteConfig.githubUsername} />
      </Suspense>
    </Section>
  );
}
