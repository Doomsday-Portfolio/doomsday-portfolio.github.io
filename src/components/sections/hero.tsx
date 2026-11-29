import Image from "next/image";
import { githubUrl, siteConfig } from "@/config/site";

const AVATAR = "https://avatars.githubusercontent.com/u/353759445?v=4";

export function Hero() {
  return (
    <section className="pt-14 pb-16 sm:pt-20">
      <div className="flex items-center gap-5">
        <Image
          src={AVATAR}
          alt=""
          width={72}
          height={72}
          priority
          className="rounded-full border border-line"
        />
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{siteConfig.name}</h1>
          <p className="mt-1 font-mono text-sm text-muted">
            {siteConfig.role.toLowerCase()} · {siteConfig.location.toLowerCase()}
          </p>
        </div>
      </div>

      <p className="mt-10 max-w-xl text-xl leading-relaxed">{siteConfig.description}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-sm">
        <a
          href="#contact"
          className="rounded-md bg-accent px-4 py-2 font-medium text-bg transition-opacity hover:opacity-90"
        >
          say hi on discord
        </a>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-line px-4 py-2 text-fg transition-colors hover:border-accent hover:text-accent"
        >
          github ↗
        </a>
        {siteConfig.available && (
          <span className="ml-1 flex items-center gap-2 text-muted">
            <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
            open to projects
          </span>
        )}
      </div>
    </section>
  );
}
