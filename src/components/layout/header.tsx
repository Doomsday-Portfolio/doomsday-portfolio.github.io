import Link from "next/link";
import { experience } from "@/config/experience";

const links = [
  { href: "/#about", label: "about" },
  { href: "/#projects", label: "projects" },
  { href: "/#github", label: "github" },
  ...(experience.length > 0 ? [{ href: "/#experience", label: "experience" }] : []),
  { href: "/#terminal", label: "terminal" },
  { href: "/#contact", label: "contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 -mx-5 border-b border-line/70 bg-bg/85 px-5 backdrop-blur sm:-mx-8 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4">
        <Link href="/" className="flex items-center gap-2 font-mono font-medium text-fg hover:text-accent">
          <span className="text-accent" aria-hidden="true">
            ~/
          </span>
          doomsday
        </Link>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm text-muted">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
