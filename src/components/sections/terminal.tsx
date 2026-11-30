"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { projects } from "@/config/projects";
import { githubUrl, siteConfig } from "@/config/site";
import { techStack } from "@/config/tech";

interface Line {
  id: number;
  input?: string;
  output?: ReactNode;
}

const COMMANDS: Record<string, string> = {
  help: "list commands",
  about: "who I am",
  stack: "what I work with",
  projects: "list projects",
  github: "open my GitHub",
  contact: "how to reach me",
  clear: "clear the screen",
};

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target={href.startsWith("#") ? undefined : "_blank"} rel="noopener noreferrer" className="text-accent hover:underline">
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
        <div className="grid grid-cols-[6rem_1fr]">
          {Object.entries(COMMANDS).map(([c, d]) => (
            <div key={c} className="contents">
              <span>{c}</span>
              <span className="text-subtle">{d}</span>
            </div>
          ))}
        </div>
      );
    case "about":
    case "whoami":
      return (
        <p>
          {siteConfig.name}, {siteConfig.role.toLowerCase()} from {siteConfig.location}.
        </p>
      );
    case "stack":
      return techStack.map((c) => (
        <p key={c.title}>
          <span className="text-subtle">{c.title.toLowerCase()}:</span> {c.items.map((i) => i.name).join(", ")}
        </p>
      ));
    case "projects":
    case "ls":
      return projects.map((p) => (
        <p key={p.slug}>
          {p.name} <span className="text-subtle">{p.tech.join(", ")}</span>
        </p>
      ));
    case "github":
      if (args[0] !== "--no-open") window.open(githubUrl, "_blank", "noopener,noreferrer");
      return (
        <p>
          opening <A href={githubUrl}>{githubUrl.replace("https://", "")}</A>
        </p>
      );
    case "contact":
      return <p>discord: {siteConfig.discord}</p>;
    case "clear":
      return "clear";
    case "sudo":
      return <p>permission denied</p>;
    default:
      return <p>{name}: command not found</p>;
  }
}

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { id: 0, input: "whoami", output: run("whoami") as ReactNode },
    { id: 1, output: <p className="text-subtle">type help to see what works</p> },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  function submit(cmd: string) {
    const result = run(cmd);
    if (result === "clear") {
      setLines([]);
    } else {
      setLines((l) => [...l, { id: nextId.current++, input: cmd, output: result }]);
    }
    if (cmd.trim()) setHistory((h) => [cmd, ...h].slice(0, 50));
    setCursor(-1);
    setValue("");
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      submit(value);
    } else if (e.key === "ArrowUp" && history[cursor + 1] !== undefined) {
      e.preventDefault();
      setCursor(cursor + 1);
      setValue(history[cursor + 1]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(cursor - 1, -1);
      setCursor(next);
      setValue(next >= 0 ? history[next] : "");
    } else if (e.key === "Tab") {
      const match = Object.keys(COMMANDS).find((c) => value && c.startsWith(value.toLowerCase()));
      if (match) {
        e.preventDefault();
        setValue(match);
      }
    }
  }

  const prompt = <span className="shrink-0 select-none text-accent">$</span>;

  return (
    <div className="rounded border border-line bg-surface font-mono text-[13px] leading-relaxed">
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-64 cursor-text overflow-y-auto p-4"
      >
        <div role="log" aria-live="polite" aria-label="Terminal output" className="space-y-1">
          {lines.map((line) => (
            <div key={line.id}>
              {line.input !== undefined && (
                <p className="flex gap-2">
                  {prompt}
                  <span className="break-all">{line.input}</span>
                </p>
              )}
              {line.output && <div className="text-fg/80">{line.output}</div>}
            </div>
          ))}
        </div>
        <div className="mt-1 flex items-center gap-2">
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
            className="min-w-0 flex-1 bg-transparent caret-accent outline-none focus-visible:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
