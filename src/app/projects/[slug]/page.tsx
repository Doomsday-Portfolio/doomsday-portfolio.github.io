import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectLinks } from "@/components/sections/projects";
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
  // params are awaited inside Suspense so navigation can show the shell right away
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.details) notFound();
  const { details } = project;

  return (
    <article className="pt-12 pb-8">
      <Link href="/#projects" className="font-mono text-sm text-subtle hover:text-fg">
        ← projects
      </Link>

      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{project.name}</h1>
        <ProjectLinks project={project} />
      </div>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg/90">{project.description}</p>
      <p className="mt-4 font-mono text-xs text-subtle">{project.tech.join(" · ")}</p>

      {project.image && (
        <Image
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          width={1200}
          height={675}
          priority
          sizes="(min-width: 768px) 720px, 100vw"
          className="mt-10 rounded border border-line"
        />
      )}

      <div className="mt-12 max-w-2xl space-y-10 leading-relaxed">
        <section>
          <h2 className="mb-3 text-lg font-medium">Why</h2>
          <p className="text-fg/85">{details.problem}</p>
        </section>
        <section>
          <h2 className="mb-3 text-lg font-medium">How</h2>
          <p className="text-fg/85">{details.solution}</p>
        </section>
        <section>
          <h2 className="mb-3 text-lg font-medium">What it does</h2>
          <ul className="list-disc space-y-2 pl-5 text-fg/85 marker:text-subtle">
            {details.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
