"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { projects } from "@/config/projects";
import { display, githubConfigured, githubUrl, siteConfig } from "@/config/site";
import { techStack } from "@/config/tech";

interface Line {
  id: number;
  kind: "input" | "output";
  content: ReactNode;
}

const COMMANDS: Record<string, string> = {
  help: "List available commands",
  about: "Who I am",
  whoami: "Short version of about",
  stack: "Technologies I work with",
  projects: "List projects",
  github: "Open my GitHub profile",
  contact: "How to reach me",
  socials: "Links to my profiles",
  clear: "Clear the terminal",
};

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target={href.startsWith("#") ? undefined : "_blank"} rel="noopener noreferrer" className="text-accent underline-offset-2 hover:underline">
    {children}
  </a>
);

function run(cmd: string): ReactNode | "clear" {
  const [name, ...args] = cmd.trim().toLowerCase().split(/\s+/);
  switch (name) {
    case "":
      return null;
    case "help":
      return (
        <div className="grid grid-cols-[110px_1fr] gap-x-4 gap-y-0.5">
          {Object.entries(COMMANDS).map(([c, d]) => (
            <div key={c} className="contents">
              <span className="text-accent">{c}</span>
              <span className="text-muted">{d}</span>
            </div>
          ))}
        </div>
      );
    case "about":
      return <p className="max-w-xl text-muted">{display(siteConfig.about.intro)}</p>;
    case "whoami":
      return (
        <p>
          {display(siteConfig.name)} <span className="text-muted">— {siteConfig.roles[0]}</span>
        </p>
      );
    case "stack":
      return (
        <div className="space-y-0.5">
          {techStack.map((c) => (
            <p key={c.title}>
              <span className="text-accent-2">{c.title.padEnd(20, " ")}</span>
              <span className="text-muted">{c.items.map((i) => i.name).join(", ")}</span>
            </p>
          ))}
        </div>
      );
    case "projects":
      return projects.length ? (
        <div className="space-y-1">
          {projects.map((p) => (
            <p key={p.slug}>
              <span className="text-accent">▸ {p.name}</span>
              {p.placeholder && <span className="text-amber-300"> [placeholder]</span>}
              <span className="text-muted"> — {p.tech.join(" · ")}</span>
            </p>
          ))}
          <p className="pt-1 text-subtle">
            → see <A href="#projects">#projects</A>
          </p>
        </div>
      ) : (
        <p className="text-muted">No projects yet.</p>
      );
    case "github":
      if (!githubConfigured) return <p className="text-amber-300">GitHub username not configured yet.</p>;
      if (args[0] !== "--no-open") window.open(githubUrl, "_blank", "noopener,noreferrer");
      return (
        <p>
          Opening <A href={githubUrl}>github.com/{siteConfig.githubUsername}</A> …
        </p>
      );
    case "contact":
      return (
        <p className="text-muted">
          Discord: <span className="text-accent">{siteConfig.contact.discord}</span> · add me and send a message
        </p>
      );
    case "socials":
      return (
        <div className="space-y-0.5">
          <p>
            GitHub &nbsp;&nbsp;<A href={githubUrl}>{githubUrl.replace("https://", "")}</A>
          </p>
          <p>
            Discord&nbsp; <span className="text-accent">{siteConfig.contact.discord}</span>
          </p>
        </div>
      );
    case "clear":
      return "clear";
    case "sudo":
      return <p className="text-amber-300">Nice try. 🙂</p>;
    default:
      return (
        <p className="text-muted">
          command not found: <span className="text-fg">{name}</span>. Type <span className="text-accent">help</span>.
        </p>
      );
  }
}

const WELCOME: Line = {
  id: 0,
  kind: "output",
  content: (
    <p className="text-muted">
      Welcome! Type <span className="text-accent">help</span> to see available commands.
    </p>
  ),
};

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([WELCOME]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  function submit(cmd: string) {
    const result = run(cmd);
    if (result === "clear") {
      setLines([]);
    } else {
      const add: Line[] = [{ id: nextId.current++, kind: "input", content: cmd }];
      if (result) add.push({ id: nextId.current++, kind: "output", content: result });
      setLines((l) => [...l, ...add]);
    }
    if (cmd.trim()) setHistory((h) => [cmd, ...h].slice(0, 50));
    setCursor(-1);
    setValue("");
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      submit(value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(cursor + 1, history.length - 1);
      if (history[next] !== undefined) {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(Math.max(next, -1));
      setValue(next >= 0 ? history[next] : "");
    } else if (e.key === "Tab") {
      const match = Object.keys(COMMANDS).find((c) => value && c.startsWith(value.toLowerCase()));
      if (match) {
        e.preventDefault();
        setValue(match);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  }

  const prompt = (
    <span className="shrink-0 select-none">
      <span className="text-success">guest</span>
      <span className="text-subtle">@</span>
      <span className="text-accent-2">portfolio</span>
      <span className="text-subtle">:~$</span>
    </span>
  );

  return (
    <div className="glass overflow-hidden rounded-2xl shadow-[0_40px_80px_-40px_rgb(124_124_255/0.35)]">
      <div className="flex items-center gap-2 border-b border-line bg-white/[0.02] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]/80" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]/80" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]/80" aria-hidden="true" />
        <span className="ml-3 font-mono text-xs text-subtle">guest@portfolio — zsh</span>
      </div>

      {/* Click anywhere to focus the input */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-[340px] cursor-text overflow-y-auto p-5 font-mono text-[13px] leading-relaxed sm:h-[380px]"
      >
        <div role="log" aria-live="polite" aria-label="Terminal output" className="space-y-2">
          {lines.map((line) =>
            line.kind === "input" ? (
              <p key={line.id} className="flex gap-2">
                {prompt}
                <span className="break-all text-fg">{line.content}</span>
              </p>
            ) : (
              <div key={line.id} className="text-fg/90">
                {line.content}
              </div>
            ),
          )}
        </div>
        <div className="mt-2 flex items-center gap-2">
          {prompt}
          <label htmlFor="terminal-input" className="sr-only">
            Terminal command
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            className="min-w-0 flex-1 bg-transparent text-fg caret-accent outline-none focus-visible:outline-none"
            placeholder="type a command…"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
        {["help", "projects", "stack", "github", "contact"].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => submit(c === "github" ? "github --no-open" : c)}
            className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-accent/40 hover:text-fg"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
