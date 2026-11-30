import { GitHubContent } from "@/components/github/github-content";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

// Rendered at build time, so the data is plain HTML. No loading state needed.
export function GitHub() {
  return (
    <Section id="github" title="GitHub">
      <GitHubContent username={siteConfig.githubUsername} />
    </Section>
  );
}
