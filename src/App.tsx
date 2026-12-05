import { About } from "@/components/site/About";
import { Experience } from "@/components/site/Experience";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { LinkList } from "@/components/site/LinkList";
import { Numbers } from "@/components/site/Numbers";
import { Section } from "@/components/site/Section";
import { Support } from "@/components/site/Support";
import { Toolbox } from "@/components/site/Toolbox";
import { TopBar } from "@/components/site/TopBar";
import { PROJECTS, WRITING } from "@/content/profile";

export function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <TopBar />
      <main id="main">
        <Hero />
        <Numbers />
        <About />
        <Experience />
        <Section id="open-source" headingId="oss-heading" number="03" title="Open source">
          <LinkList items={PROJECTS} />
        </Section>
        <Section id="writing" headingId="writing-heading" number="04" title="Writing & press">
          <LinkList items={WRITING} />
        </Section>
        <Toolbox />
      </main>
      <Support />
      <Footer />
    </>
  );
}
