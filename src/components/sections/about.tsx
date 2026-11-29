import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { display, isPlaceholder, siteConfig } from "@/config/site";

export function About() {
  const { about } = siteConfig;
  const hasPlaceholder = isPlaceholder(about.intro) || isPlaceholder(about.passion);

  return (
    <Section id="about" eyebrow="About" title="About me.">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <Reveal className="space-y-6 text-lg leading-relaxed text-muted">
          {hasPlaceholder && <PlaceholderBadge />}
          <p className="text-fg/90">{display(about.intro)}</p>
          <p>{display(about.passion)}</p>

          <div className="pt-4">
            <h3 className="mb-4 font-mono text-xs tracking-[0.2em] text-subtle uppercase">What I like working on</h3>
            <ul className="flex flex-wrap gap-2">
              {about.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-line bg-white/[0.02] px-3.5 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
                >
                  {display(interest)}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid gap-4">
          {about.approach.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <SpotlightCard className="group p-6">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>
                  <div>
                    <h3 className="font-medium text-fg">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{display(item.text)}</p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
