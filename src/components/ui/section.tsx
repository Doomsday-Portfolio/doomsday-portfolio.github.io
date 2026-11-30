import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  /** Short line under the title. */
  intro?: ReactNode;
  children: ReactNode;
}

export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-line py-20">
      <h2 id={`${id}-title`} className="flex items-baseline gap-3 text-3xl font-semibold tracking-tight">
        <span className="font-mono text-xl text-accent" aria-hidden="true">
          #
        </span>
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}
