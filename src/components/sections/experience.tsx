import { Section } from "@/components/ui/section";
import { experience } from "@/config/experience";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ul className="space-y-6">
        {experience.map((e, i) => (
          <li key={`${e.title}-${i}`} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <span className="font-mono text-sm text-subtle">{e.period}</span>
            <div>
              <p className="font-medium">
                {e.url ? (
                  <a href={e.url} target="_blank" rel="noopener noreferrer" className="link">
                    {e.title}
                  </a>
                ) : (
                  e.title
                )}
                <span className="font-normal text-muted"> · {e.organization}</span>
              </p>
              {e.description && <p className="mt-1 text-fg/85">{e.description}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
