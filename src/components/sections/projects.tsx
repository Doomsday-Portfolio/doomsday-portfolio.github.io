import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { projects, type Project } from "@/config/projects";
import { languageColor } from "@/lib/language-colors";

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <span className="relative z-10 flex shrink-0 gap-4 font-mono text-xs text-subtle">
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
          source ↗
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
          {project.liveLabel ?? "live"} ↗
        </a>
      )}
    </span>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <li className="group relative flex flex-col rounded-lg border border-line bg-surface/50 p-5 transition-colors hover:border-accent/60">
      {p.image && (
        <Image
          src={p.image}
          alt={`Screenshot of ${p.name}`}
          width={1200}
          height={675}
          sizes="(min-width: 640px) 360px, 100vw"
          className="mb-4 aspect-[16/10] w-full rounded border border-line object-cover object-top"
        />
      )}
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-medium">
          {p.details ? (
            <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
              {p.name}
            </Link>
          ) : (
            p.name
          )}
        </h3>
        <ProjectLinks project={p} />
      </div>
      <p className="mt-2 flex-1 leading-relaxed text-fg/80">{p.description}</p>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
        {p.tech.map((t) => (
          <li key={t} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: languageColor(t) }} aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>
    </li>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      {projects.length === 0 ? (
        <p className="text-muted">Nothing here yet.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </ul>
      )}
    </Section>
  );
}
