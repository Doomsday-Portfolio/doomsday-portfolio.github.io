import { Section } from "@/components/ui/section";
import { CopyButton } from "@/components/ui/copy-button";
import { githubUrl, siteConfig } from "@/config/site";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-xl leading-relaxed text-fg/90">
        The easiest way to reach me is Discord. Add me and send a message.
      </p>
      <dl className="mt-6 grid grid-cols-[5rem_1fr] gap-y-3 font-mono text-sm">
        <dt className="text-subtle">discord</dt>
        <dd className="flex items-baseline gap-4">
          <span>{siteConfig.discord}</span>
          <CopyButton value={siteConfig.discord} label="Copy Discord username" />
        </dd>
        <dt className="text-subtle">github</dt>
        <dd>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="link">
            {siteConfig.githubUsername}
          </a>
        </dd>
      </dl>
    </Section>
  );
}
