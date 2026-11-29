import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { Reveal } from "@/components/ui/reveal";
import { ProjectPreview } from "@/components/sections/project-preview";
import { getProject, projects } from "@/config/projects";

export function generateStaticParams() {
  return projects.filter((p) => p.details).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: project.description };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  // params are awaited inside Suspense so navigation can show the shell instantly
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

function ProjectSkeleton() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-32 pb-24 sm:px-8" aria-busy="true">
      <span className="sr-only">Loading project...</span>
      <div className="skeleton h-4 w-28" />
      <div className="skeleton mt-12 h-3 w-24" />
      <div className="skeleton mt-4 h-14 w-2/3" />
      <div className="skeleton mt-6 h-4 w-full max-w-xl" />
      <div className="skeleton mt-14 aspect-[16/9] w-full rounded-2xl!" />
    </div>
  );
}

async function ProjectDetail({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.details) notFound();
  const { details } = project;

  return (
    <article className="mx-auto max-w-4xl px-5 pt-32 pb-24 sm:px-8">
      <Reveal>
        <Link href="/#projects" className="group mb-10 inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" /> All projects
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">Case study</p>
          {project.placeholder && <PlaceholderBadge />}
        </div>
        <h1 className="text-gradient mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">{project.name}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{project.description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <ButtonLink href={project.liveUrl}>
              Live demo <ArrowUpRight size={16} />
            </ButtonLink>
          )}
          {project.githubUrl && (
            <ButtonLink href={project.githubUrl} variant="secondary">
              <GithubIcon size={16} /> Source code
            </ButtonLink>
          )}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <ProjectPreview project={project} priority className="glass mt-14 aspect-[16/9] rounded-2xl" />
      </Reveal>

      <div className="mt-16 grid gap-12 md:grid-cols-[1fr_220px]">
        <div className="space-y-10">
          <Reveal>
            <h2 className="mb-3 text-xl font-medium text-fg">The problem</h2>
            <p className="leading-relaxed text-muted">{details.problem}</p>
          </Reveal>
          <Reveal>
            <h2 className="mb-3 text-xl font-medium text-fg">The solution</h2>
            <p className="leading-relaxed text-muted">{details.solution}</p>
          </Reveal>
          <Reveal>
            <h2 className="mb-4 text-xl font-medium text-fg">Highlights</h2>
            <ul className="space-y-3">
              {details.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-muted">
                  <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal>
          <aside className="md:sticky md:top-28">
            <h2 className="mb-4 font-mono text-xs tracking-[0.2em] text-subtle uppercase">Tech</h2>
            <ul className="flex flex-wrap gap-2 md:flex-col md:items-start">
              {project.tech.map((t) => (
                <li key={t} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </div>
    </article>
  );
}
