import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  headingId: string;
  number: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, headingId, number, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={headingId}>
      <h2 id={headingId} className="label">
        <span className="num">{number}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
