import { Section } from "@/components/ui/section";
import { TechIcon } from "@/components/ui/tech-icon";
import { techStack } from "@/config/tech";

export function TechStack() {
  return (
    <Section id="stack" title="Stack">
      <div className="space-y-6">
        {techStack.map((category) => (
          <div key={category.title} className="grid gap-3 sm:grid-cols-[10rem_1fr]">
            <h3 className="pt-1.5 font-mono text-xs text-subtle">{category.title.toLowerCase()}</h3>
            <ul className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center gap-2 rounded-md border border-line bg-surface/50 px-3 py-1.5 text-sm text-fg/90 transition-colors hover:border-accent/60"
                >
                  <span className="text-muted">
                    <TechIcon icon={item.icon} size={14} />
                  </span>
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
