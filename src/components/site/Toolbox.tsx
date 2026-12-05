import { EDUCATION, SKILLS } from "@/content/profile";
import { Section } from "./Section";

export function Toolbox() {
  return (
    <Section headingId="skills-heading" number="05" title="Toolbox">
      <dl className="skills">
        {SKILLS.map((skill) => (
          <div key={skill.label}>
            <dt className="label">{skill.label}</dt>
            <dd>{skill.value}</dd>
          </div>
        ))}
        <div className="edu">
          <dt className="label">Education</dt>
          <dd>
            {EDUCATION.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </dd>
        </div>
      </dl>
    </Section>
  );
}
