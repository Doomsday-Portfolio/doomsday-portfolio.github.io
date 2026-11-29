import type { CSSProperties } from "react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { TechIcon, techColor } from "@/components/ui/tech-icon";
import { techStack } from "@/config/tech";

export function TechStack() {
  return (
    <Section
      id="stack"
      eyebrow="Tech Stack"
      title="What I work with."
      description="The languages and tools I use most."
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {techStack.map((category, ci) => (
          <Reveal key={category.title} delay={ci * 0.06} className="bg-bg">
            <div className="h-full bg-surface/60 p-6 sm:p-8">
              <h3 className="mb-6 font-mono text-xs tracking-[0.2em] text-subtle uppercase">{category.title}</h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    style={{ "--brand": techColor(item.icon) } as CSSProperties}
                    className="group relative flex flex-col items-center gap-3 rounded-xl border border-transparent px-3 py-5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-line hover:bg-white/[0.03]"
                  >
                    <span className="relative grid h-11 w-11 place-items-center text-muted transition-colors duration-300 group-hover:text-[var(--brand)]">
                      <span
                        className="absolute inset-0 rounded-full bg-[var(--brand)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-25"
                        aria-hidden="true"
                      />
                      <TechIcon icon={item.icon} size={26} />
                    </span>
                    <span className="text-sm text-muted transition-colors group-hover:text-fg">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
