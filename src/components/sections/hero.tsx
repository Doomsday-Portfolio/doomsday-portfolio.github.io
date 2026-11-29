import { ArrowRight, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/brand-icons";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { display, githubUrl, isPlaceholder, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { HeroMotion } from "./hero-motion";
import { RoleRotator } from "./role-rotator";

const statusStyles = {
  available: "bg-success",
  limited: "bg-amber-400",
  unavailable: "bg-subtle",
} as const;

export function Hero() {
  const { availability } = siteConfig;
  const namePlaceholder = isPlaceholder(siteConfig.name);

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center pt-28 pb-16">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <HeroMotion>
          <div data-hero-item className="mb-8 flex flex-wrap items-center gap-3">
            <span className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-3 text-xs text-muted">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  statusStyles[availability.status],
                  availability.status === "available" && "animate-pulse-dot",
                )}
                aria-hidden="true"
              />
              <span>{availability.label}</span>
            </span>
            {siteConfig.location && (
              <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                <MapPin size={12} aria-hidden="true" />
                {display(siteConfig.location)}
              </span>
            )}
          </div>

          <p data-hero-item className="mb-3 flex items-center gap-3 font-mono text-sm text-muted">
            Hi, I&apos;m
            {namePlaceholder && <PlaceholderBadge />}
          </p>
          <h1 data-hero-item className="text-gradient text-[clamp(2.75rem,9vw,7rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
            {display(siteConfig.name)}
          </h1>
          <p
            data-hero-item
            className="mt-5 text-[clamp(1.5rem,4.2vw,3.25rem)] leading-tight font-medium tracking-tight text-fg/90"
          >
            {siteConfig.headline}
          </p>

          <div data-hero-item className="mt-8 max-w-2xl space-y-3 text-base text-muted sm:text-lg">
            <p className="flex flex-wrap items-center gap-x-2">
              <span className="font-mono text-subtle">&gt;</span>
              <RoleRotator roles={siteConfig.roles} />
            </p>
            <p className="leading-relaxed">{display(siteConfig.description)}</p>
          </div>

          <div data-hero-item className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="#contact">
              Contact me
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={githubUrl} variant="secondary">
              <GithubIcon size={16} />
              GitHub
            </ButtonLink>
          </div>
        </HeroMotion>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.3em] text-subtle uppercase transition-colors hover:text-muted sm:flex"
        aria-label="Scroll to About section"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-4 animate-[scroll-line_2s_ease-in-out_infinite] bg-gradient-to-b from-transparent to-accent" />
        </span>
      </a>
    </section>
  );
}
