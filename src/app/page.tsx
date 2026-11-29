import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { GitHub } from "@/components/sections/github";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { TechStack } from "@/components/sections/tech-stack";
import { Terminal } from "@/components/sections/terminal";
import { Section } from "@/components/ui/section";
import { experience } from "@/config/experience";
import { Reveal } from "@/components/ui/reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <GitHub />
      {experience.length > 0 && <Experience />}
      <Section
        id="terminal"
        eyebrow="Terminal"
        title="Or use the terminal."
        description={
          <>
            Same info, different format. Type <code className="font-mono text-fg">help</code> to see what works.
          </>
        }
      >
        <Reveal className="mx-auto max-w-3xl">
          <Terminal />
        </Reveal>
      </Section>
      <Contact />
    </>
  );
}
