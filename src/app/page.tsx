import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { GitHub } from "@/components/sections/github";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Stats } from "@/components/sections/stats";
import { TechStack } from "@/components/sections/tech-stack";
import { Terminal } from "@/components/sections/terminal";
import { Section } from "@/components/ui/section";
import { experience } from "@/config/experience";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Projects />
      <TechStack />
      <GitHub />
      {experience.length > 0 && <Experience />}
      <Section
        id="terminal"
        title="Terminal"
        intro={
          <>
            Same info, different format. Try <code className="font-mono text-fg">help</code> or{" "}
            <code className="font-mono text-fg">projects</code>.
          </>
        }
      >
        <Terminal />
      </Section>
      <Contact />
    </>
  );
}
