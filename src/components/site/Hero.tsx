import { buttonVariants } from "@/components/ui/button";
import { LINKS } from "@/content/profile";
import { CoffeeIcon, GitHubIcon, LinkedInIcon } from "./icons";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading" style={{ display: "block" }}>
      <p className="label">VP of Engineering · Bangkok</p>
      <h1 id="hero-heading">Tetsuya Wakita</h1>
      <p className="lede">
        I build backend platforms that run at <em>billions of requests a month</em>, and the
        engineering organizations that keep them running. These days I spend most of my time on
        AI-augmented engineering: putting LLM agents into real production workflows.
      </p>
      <div className="hero-meta label">
        <span>LR, Inc.</span>
        <span>10+ years in engineering</span>
        <span>Japan · Thailand · Vietnam · India</span>
      </div>
      {/* Link-styled buttons use buttonVariants on a plain <a>: Base UI's Button
          would add role="button" to an anchor and hide that it navigates. */}
      <div className="actions">
        <a className={buttonVariants()} href={LINKS.linkedin} rel="me noopener">
          <LinkedInIcon />
          LinkedIn
        </a>
        <a className={buttonVariants()} href={LINKS.github} rel="me noopener">
          <GitHubIcon />
          GitHub
        </a>
        <a className={buttonVariants({ variant: "coffee" })} href={LINKS.coffee} rel="noopener">
          <CoffeeIcon />
          Buy me a coffee
        </a>
      </div>
    </section>
  );
}
