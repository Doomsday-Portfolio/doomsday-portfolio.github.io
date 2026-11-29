import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { projects, type Project } from "@/config/projects";

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <span className="flex shrink-0 gap-4 font-mono text-xs text-subtle">
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
          source ↗
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
          live ↗
        </a>
      )}
    </span>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      {projects.length === 0 ? (
        <p className="text-muted">Nothing here yet.</p>
      ) : (
        <ul className="divide-y divide-line">
          {projects.map((p) => (
            <li key={p.slug} className="py-6 first:pt-0">
              {p.image && (
                <Image
                  src={p.image}
                  alt={`Screenshot of ${p.name}`}
                  width={1200}
                  height={675}
                  sizes="(min-width: 768px) 720px, 100vw"
                  className="mb-5 rounded border border-line"
                />
              )}
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-lg font-medium">
                  {p.details ? (
                    <Link href={`/projects/${p.slug}`} className="hover:text-accent">
                      {p.name}
                    </Link>
                  ) : (
                    p.name
                  )}
                </h3>
                <ProjectLinks project={p} />
              </div>
              <p className="mt-2 max-w-2xl leading-relaxed text-fg/85">{p.description}</p>
              <p className="mt-3 font-mono text-xs text-subtle">{p.tech.join(" · ")}</p>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
