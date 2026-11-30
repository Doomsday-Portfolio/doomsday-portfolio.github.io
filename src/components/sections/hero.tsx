import Image from "next/image";
import type { ReactNode } from "react";
import { githubUrl, siteConfig } from "@/config/site";

const AVATAR = "https://avatars.githubusercontent.com/u/353759445?v=4";

const str = (s: string) => <span className="text-[#a5d6a7]">&quot;{s}&quot;</span>;
const num = (n: number) => <span className="text-[#90caf9]">{n}</span>;

function ProfileCard() {
  const rows: Array<[string, ReactNode]> = [
    ["name", str(siteConfig.name)],
    ["age", num(siteConfig.age)],
    ["from", str(siteConfig.location)],
    ["coding_since", <>{str(`age ${siteConfig.startedCodingAt}`)}</>],
    [
      "learning",
      <>
        [
        {siteConfig.learning.map((l, i) => (
          <span key={l}>
            {i > 0 && ", "}
            {str(l)}
          </span>
        ))}
        ]
      </>,
    ],
    ["status", str(siteConfig.available ? "open to projects" : "busy")],
  ];

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-line bg-surface font-mono text-[13px] leading-7 shadow-[0_20px_60px_-30px_rgb(0_0_0/0.9)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-2 text-xs text-subtle">
        <span>me.json</span>
        <span>{rows.length + 2} lines</span>
      </div>
      <pre className="overflow-x-auto px-4 py-3">
        <span className="text-subtle">{"{"}</span>
        {"\n"}
        {rows.map(([key, value], i) => (
          <span key={key}>
            {"  "}
            <span className="text-accent">&quot;{key}&quot;</span>
            <span className="text-subtle">: </span>
            {value}
            <span className="text-subtle">{i < rows.length - 1 ? "," : ""}</span>
            {"\n"}
          </span>
        ))}
        <span className="text-subtle">{"}"}</span>
      </pre>
    </div>
  );
}

export function Hero() {
  return (
    <section className="grid items-center gap-12 pt-16 pb-20 sm:pt-24 lg:grid-cols-[1.35fr_1fr]">
      {/* min-w-0: grid items would otherwise grow to fit the long code lines and overflow on phones */}
      <div className="min-w-0">
        <div className="flex items-center gap-5">
          <Image
            src={AVATAR}
            alt=""
            width={84}
            height={84}
            priority
            className="rounded-full border-2 border-line"
          />
          <div>
            <p className="font-mono text-sm text-accent">hey, I&apos;m</p>
            <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">{siteConfig.name}</h1>
          </div>
        </div>

        <p className="mt-3 font-mono text-sm text-muted">
          {siteConfig.role.toLowerCase()} · {siteConfig.location.toLowerCase()}
        </p>

        <p className="mt-8 max-w-xl text-xl leading-relaxed text-fg/90 sm:text-2xl sm:leading-relaxed">
          {siteConfig.description}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3 font-mono text-sm">
          <a
            href="#contact"
            className="rounded-md bg-accent px-5 py-2.5 font-medium text-bg transition hover:-translate-y-0.5 hover:brightness-110"
          >
            say hi on discord
          </a>
          <a
            href="#projects"
            className="rounded-md border border-line px-5 py-2.5 text-fg transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
          >
            see my projects
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 py-2.5 text-muted transition-colors hover:text-accent"
          >
            github ↗
          </a>
        </div>
      </div>

      <ProfileCard />
    </section>
  );
}
