import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-14">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-fg/90">
          {siteConfig.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <aside className="h-fit rounded-lg border border-line bg-surface/60 p-5">
          <h3 className="font-mono text-xs text-accent">right now</h3>
          <ul className="mt-3 space-y-2 text-sm text-fg/90">
            <li>learning {siteConfig.learning.join(" and ")}</li>
            <li>in school in {siteConfig.location}</li>
            {siteConfig.available && <li>open to new projects</li>}
          </ul>

          {siteConfig.interests.length > 0 && (
            <>
              <h3 className="mt-6 font-mono text-xs text-accent">into</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {siteConfig.interests.map((i) => (
                  <li key={i} className="rounded border border-line px-2 py-1 font-mono text-xs text-muted">
                    {i}
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>
    </Section>
  );
}
