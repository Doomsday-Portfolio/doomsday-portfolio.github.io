import { repoUrl, siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-16 flex flex-wrap justify-between gap-4 border-t border-line py-8 font-mono text-xs text-subtle">
      <span>{siteConfig.name.toLowerCase()}</span>
      <span>
        <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
          source
        </a>
        {" · "}
        <a href="#main" className="hover:text-fg">
          back to top
        </a>
      </span>
    </footer>
  );
}
