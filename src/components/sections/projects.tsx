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

/** Screenshot if there is one, otherwise a plain title tile. Never a fake screenshot. */
function Cover({ project: p }: { project: Project }) {
  if (p.image) {
    return (
      <Image
        src={p.image}
        alt={`Screenshot of ${p.name}`}
        width={1200}
        height={750}
        sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
        className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
      />
    );
  }
  return (
    <div className="flex h-full flex-col justify-between bg-[radial-gradient(circle_at_1px_1px,var(--color-line)_1px,transparent_0)] [background-size:18px_18px] p-6">
      <span className="font-mono text-xs text-subtle">{p.slug}/</span>
      <div>
        <p className="font-mono text-3xl font-medium tracking-tight text-fg/90 transition-colors group-hover:text-accent">
          {p.name}
        </p>
        <div className="mt-3 flex gap-1.5" aria-hidden="true">
          {p.tech.slice(0, 5).map((t) => (
            <span key={t} className="h-1.5 w-8 rounded-full" style={{ background: languageColor(t) }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project: p, wide }: { project: Project; wide?: boolean }) {
  return (
    <li
      className={`group relative flex flex-col overflow-hidden rounded-lg border border-line bg-surface/50 transition-colors hover:border-accent/60 ${wide ? "sm:col-span-2 lg:grid lg:grid-cols-2" : ""}`}
    >
      <div
        className={`aspect-[16/10] overflow-hidden border-b border-line bg-bg ${wide ? "lg:aspect-auto lg:min-h-72 lg:border-r lg:border-b-0" : ""}`}
      >
        <Cover project={p} />
      </div>
      <div className={`flex flex-1 flex-col p-5 ${wide ? "lg:justify-center lg:p-8" : ""}`}>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-medium">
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
      </div>
    </li>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Stuff I've built. Click one for the details.">
      {projects.length === 0 ? (
        <p className="text-muted">Nothing here yet.</p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2">
          {projects.map((p, i) => (
            // With an odd number of projects the first one is shown wide, so the grid stays even.
            <ProjectCard key={p.slug} project={p} wide={i === 0 && projects.length % 2 === 1} />
          ))}
        </ul>
      )}
    </Section>
  );
}
