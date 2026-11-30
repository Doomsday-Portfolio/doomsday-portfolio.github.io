import { CopyButton } from "@/components/ui/copy-button";
import { githubUrl, siteConfig } from "@/config/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 border-t border-line py-20">
      <div className="rounded-xl border border-line bg-surface/60 p-8 sm:p-12">
        <p className="font-mono text-sm text-accent"># contact</p>
        <h2 id="contact-title" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Got an idea, a bug or just want to talk code?
        </h2>
        <p className="mt-4 max-w-xl text-lg text-muted">Add me on Discord and send a message.</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <div className="flex items-center gap-4 rounded-md border border-line bg-bg px-5 py-3">
            <span className="font-mono text-xs text-subtle">discord</span>
            <span className="font-mono text-xl text-fg">{siteConfig.discord}</span>
            <CopyButton value={siteConfig.discord} label="Copy Discord username" />
          </div>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-muted transition-colors hover:text-accent"
          >
            or check my github ↗
          </a>
        </div>
      </div>
    </section>
  );
}
