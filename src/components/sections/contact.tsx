import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { CopyButton } from "@/components/ui/copy-button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { githubUrl, siteConfig } from "@/config/site";

function ChannelCard({
  icon,
  label,
  value,
  hint,
  href,
  action,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  hint: string;
  href?: string;
  action?: ReactNode;
}) {
  return (
    <SpotlightCard className="group flex h-full items-center gap-5 p-6">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-white/[0.03] text-muted transition-colors group-hover:text-fg">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-subtle">{label}</p>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="block truncate text-lg font-medium text-fg after:absolute after:inset-0 hover:text-accent">
            {value}
          </a>
        ) : (
          <p className="truncate font-mono text-lg font-medium text-fg">{value}</p>
        )}
        <p className="mt-0.5 text-sm text-muted">{hint}</p>
      </div>
      {action ?? (
        <ArrowUpRight
          size={18}
          className="text-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
          aria-hidden="true"
        />
      )}
    </SpotlightCard>
  );
}

export function Contact() {
  const { discord } = siteConfig.contact;

  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch." description="The easiest way to reach me is Discord. Just add me and send a message.">
      <div className="grid max-w-4xl gap-4 md:grid-cols-2">
        <Reveal className="h-full">
          <ChannelCard
            icon={<MessageCircle size={20} />}
            label="Discord"
            value={discord}
            hint="Add me as a friend"
            action={<CopyButton value={discord} label="Copy Discord username" />}
          />
        </Reveal>
        <Reveal delay={0.08} className="h-full">
          <ChannelCard
            icon={<GithubIcon size={20} />}
            label="GitHub"
            value={`@${siteConfig.githubUsername}`}
            hint="Code, issues and projects"
            href={githubUrl}
          />
        </Reveal>
      </div>
    </Section>
  );
}
