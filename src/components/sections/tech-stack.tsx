import { Section } from "@/components/ui/section";
import { TechIcon } from "@/components/ui/tech-icon";
import { techStack } from "@/config/tech";

export function TechStack() {
  return (
    <Section id="stack" title="Stack">
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {techStack.map((category) => (
          <div key={category.title}>
            <h3 className="mb-3 font-mono text-xs text-subtle">{category.title.toLowerCase()}</h3>
            <ul className="space-y-2">
              {category.items.map((item) => (
                <li key={item.name} className="flex items-center gap-3 text-fg/90">
                  <span className="text-subtle">
                    <TechIcon icon={item.icon} />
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
