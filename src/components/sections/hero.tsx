import { githubUrl, siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="pt-16 pb-14 sm:pt-24">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{siteConfig.name}</h1>
      <p className="mt-3 font-mono text-sm text-muted">
        {siteConfig.role.toLowerCase()} · {siteConfig.location.toLowerCase()}
      </p>
      <p className="mt-8 max-w-xl text-lg leading-relaxed">{siteConfig.description}</p>
      <p className="mt-8 text-muted">
        {siteConfig.available && <>Open to new projects. </>}
        Best way to reach me is{" "}
        <a href="#contact" className="link">
          Discord
        </a>
        , my code is on{" "}
        <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="link">
          GitHub
        </a>
        .
      </p>
    </section>
  );
}
