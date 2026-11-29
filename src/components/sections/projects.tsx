import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { GithubIcon } from "@/components/ui/brand-icons";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { projects, type Project } from "@/config/projects";
import { cn } from "@/lib/utils";
import { ProjectPreview } from "./project-preview";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="relative z-10 flex items-center gap-1">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-fg"
          aria-label={`${project.name} source code on GitHub`}
        >
          <GithubIcon size={16} />
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-fg"
          aria-label={`${project.name} live demo`}
        >
          <ArrowUpRight size={18} />
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, featured, wide }: { project: Project; featured?: boolean; wide?: boolean }) {
  return (
    <SpotlightCard className={cn("group flex h-full flex-col overflow-hidden transition-transform duration-500 hover:-translate-y-1", wide && "lg:flex-row")}>
      <ProjectPreview
        project={project}
        className={cn(
          "border-b border-line",
          featured ? "aspect-[16/9]" : "aspect-[16/8]",
          wide && "lg:aspect-auto lg:min-h-80 lg:w-1/2 lg:shrink-0 lg:border-r lg:border-b-0",
        )}
      />
      <div className={cn("flex flex-1 flex-col p-6", wide && "lg:p-10")}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {featured && <span className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">Featured</span>}
              {project.placeholder && <PlaceholderBadge />}
            </div>
            <h3 className="mt-1.5 text-lg font-medium text-fg">
              {project.details ? (
                <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
                  {project.name}
                </Link>
              ) : (
                project.name
              )}
            </h3>
          </div>
          <ProjectLinks project={project} />
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md border border-line bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-muted">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Projects."
      description="Things I've built. Some are finished, others are still growing."
    >
      {projects.length === 0 ? (
        <p className="text-muted">No projects yet - add them in src/config/projects.ts.</p>
      ) : (
        <div className="space-y-6">
          {featured.length > 0 && (
            <div className={cn("grid gap-6", featured.length > 1 && "md:grid-cols-2")}>
              {featured.map((p, i) => {
                // With an odd number of featured projects the last one spans the full row.
                const wide = featured.length % 2 === 1 && i === featured.length - 1;
                return (
                  <Reveal key={p.slug} delay={i * 0.08} className={cn("h-full", wide && "md:col-span-2")}>
                    <ProjectCard project={p} featured wide={wide} />
                  </Reveal>
                );
              })}
            </div>
          )}
          {rest.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.06} className="h-full">
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      )}
    </Section>
  );
}
