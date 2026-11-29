import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-2xl space-y-5 leading-relaxed text-fg/90">
        {siteConfig.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {siteConfig.interests.length > 0 && (
          <p className="text-muted">Things I like working on: {siteConfig.interests.join(", ")}.</p>
        )}
      </div>
    </Section>
  );
}
