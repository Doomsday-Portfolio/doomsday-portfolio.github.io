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
    <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pt-8 pb-4">
      <Link href="/" className="font-mono font-medium text-fg hover:text-accent">
        doomsday
      </Link>
      <nav aria-label="Main">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm text-muted">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-fg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
