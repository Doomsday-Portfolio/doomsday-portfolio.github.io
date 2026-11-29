import type { ReactNode } from "react";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-14">
      <h2 id={`${id}-title`} className="mb-8 text-xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}
