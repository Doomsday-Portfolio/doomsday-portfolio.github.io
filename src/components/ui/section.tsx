import type { ReactNode } from "react";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-14">
      <h2 id={`${id}-title`} className="mb-8 flex items-baseline gap-2 text-xl font-semibold">
        <span className="font-mono text-base text-accent" aria-hidden="true">
          #
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}
