import Image from "next/image";
import type { Project } from "@/config/projects";
import { cn } from "@/lib/utils";

/** Screenshot if provided, otherwise a clearly labelled abstract preview. */
export function ProjectPreview({ project, className, priority }: { project: Project; className?: string; priority?: boolean }) {
  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden bg-surface-2", className)}>
        <Image
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          priority={priority}
        />
      </div>
    );
  }

  // Deterministic hue from the slug so each preview looks distinct
  const hue = [...project.slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  const initials = project.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div
      className={cn("relative overflow-hidden bg-surface-2", className)}
      role="img"
      aria-label={`${project.name} — no screenshot available`}
    >
      <div
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        style={{
          background: `radial-gradient(120% 90% at 20% 0%, hsl(${hue} 70% 60% / 0.35), transparent 55%), radial-gradient(90% 80% at 100% 100%, hsl(${(hue + 60) % 360} 70% 60% / 0.25), transparent 60%)`,
        }}
      />
      <div className="grid-bg absolute inset-0 opacity-60 [mask-image:none]" />
      {/* Mock window chrome */}
      <div className="absolute inset-x-6 top-6 bottom-0 rounded-t-xl border border-b-0 border-white/10 bg-bg/60 backdrop-blur-sm transition-transform duration-700 group-hover:-translate-y-1">
        <div className="flex gap-1.5 border-b border-white/5 px-3 py-2.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <div className="grid h-[calc(100%-2rem)] place-items-center">
          <span className="text-gradient text-5xl font-semibold tracking-tighter">{initials}</span>
        </div>
      </div>
      <span className="absolute right-3 bottom-3 rounded-md bg-black/50 px-2 py-1 font-mono text-[10px] text-white/50">
        No screenshot
      </span>
    </div>
  );
}
