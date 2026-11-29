import { Award, Briefcase, Flag, GitPullRequest, GraduationCap, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { experience, type ExperienceKind } from "@/config/experience";

const kinds: Record<ExperienceKind, { icon: LucideIcon; label: string }> = {
  work: { icon: Briefcase, label: "Work" },
  education: { icon: GraduationCap, label: "Education" },
  certificate: { icon: Award, label: "Certificate" },
  opensource: { icon: GitPullRequest, label: "Open Source" },
  milestone: { icon: Flag, label: "Milestone" },
};

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="The journey so far.">
      <ol className="relative max-w-3xl">
          <span
            className="absolute top-2 bottom-2 left-[19px] w-px bg-gradient-to-b from-accent/60 via-line to-transparent"
            aria-hidden="true"
          />
          {experience.map((entry, i) => {
            const { icon: Icon, label } = kinds[entry.kind];
            return (
              <li key={`${entry.title}-${i}`} className="group relative pb-10 last:pb-0">
                <Reveal delay={i * 0.06} className="grid grid-cols-[40px_1fr] gap-5">
                  <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-muted transition-colors group-hover:border-accent/50 group-hover:text-accent">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <div className="pt-1.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-mono text-xs text-subtle">{entry.period}</span>
                      <span className="font-mono text-[10px] tracking-[0.15em] text-accent/80 uppercase">{label}</span>
                      {entry.placeholder && <PlaceholderBadge />}
                    </div>
                    <h3 className="mt-2 font-medium text-fg">
                      {entry.title}
                      <span className="text-muted"> · {entry.organization}</span>
                    </h3>
                    {entry.description && <p className="mt-2 text-sm leading-relaxed text-muted">{entry.description}</p>}
                    {entry.url && (
                      <a href={entry.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-accent hover:underline">
                        View →
                      </a>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
    </Section>
  );
}
