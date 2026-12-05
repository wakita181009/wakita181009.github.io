import { buttonVariants } from "@/components/ui/button";
import { LINKS } from "@/content/profile";
import { CoffeeIcon } from "./icons";

export function Support() {
  return (
    <aside id="support" className="support" aria-labelledby="support-heading">
      <div className="support-card">
        <div>
          <h2 id="support-heading">Found something useful here?</h2>
          <p>
            If one of my open-source projects or articles saved you some time, you can buy me a
            coffee. It goes straight back into side projects.
          </p>
        </div>
        <a
          className={buttonVariants({ variant: "coffee-inverse", size: "lg" })}
          href={LINKS.coffee}
          rel="noopener"
        >
          <CoffeeIcon />
          Buy me a coffee
        </a>
      </div>
    </aside>
  );
}
