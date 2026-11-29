import { display, githubUrl, siteConfig } from "@/config/site";
import { GithubIcon } from "@/components/ui/brand-icons";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:px-8">
        <p>
          <span className="text-fg">{display(siteConfig.name)}</span> · built with Next.js
          <span className="hidden sm:inline"> · </span>
          <span className="mt-1 block text-center text-xs sm:mt-0 sm:inline sm:text-sm">AI helped with the interface, to be honest</span>
        </p>
        <div className="flex items-center gap-1">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/5 hover:text-fg">
            <GithubIcon size={16} />
          </a>
          <a href="#top" className="ml-2 rounded-full px-3 py-1.5 font-mono text-xs hover:bg-white/5 hover:text-fg">
            ↑ top
          </a>
        </div>
      </div>
    </footer>
  );
}
