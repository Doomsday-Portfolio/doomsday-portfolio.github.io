import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { techStack } from "@/config/tech";

/** A row of real numbers. Everything is counted from the config, nothing hardcoded here. */
export function Stats() {
  const languages = techStack.find((c) => c.title.toLowerCase() === "languages")?.items.length ?? 0;
  const items = [
    { value: String(siteConfig.age - siteConfig.startedCodingAt), label: "years writing code" },
    { value: String(projects.length), label: "projects on here" },
    ...(languages ? [{ value: String(languages), label: "languages I use" }] : []),
    ...siteConfig.stats,
  ];

  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-lg border border-line sm:grid-cols-4">
      {items.map((s, i) => (
        <div
          key={s.label}
          className={`px-5 py-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line sm:border-t-0" : ""} ${i > 0 ? "sm:border-l" : ""}`}
        >
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span className="block text-3xl font-semibold tracking-tight text-fg">{s.value}</span>
            <span className="mt-1 block font-mono text-xs text-muted">{s.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
