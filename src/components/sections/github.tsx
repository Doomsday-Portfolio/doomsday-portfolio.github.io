import { GitHubContent } from "@/components/github/github-content";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

export function GitHub() {
  return (
    <Section id="github" title="GitHub">
      <GitHubContent username={siteConfig.githubUsername} />
    </Section>
  );
}
