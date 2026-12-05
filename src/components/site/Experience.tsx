import { Fragment } from "react";
import { Separator } from "@/components/ui/separator";
import { ROLES, type Position, type Role } from "@/content/profile";
import { Section } from "./Section";

function PositionBlock({ position }: { position: Position }) {
  return (
    <div className="position">
      {position.period ? (
        <div className="position-head">
          <h4>{position.title}</h4>
          <span className="label">{position.period}</span>
        </div>
      ) : (
        <h4>{position.title}</h4>
      )}
      {position.highlights.length > 0 && (
        <ul>
          {position.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function RoleBlock({ role }: { role: Role }) {
  return (
    <article className="role">
      <div className="role-head">
        <h3>
          <a href={role.url} rel="noopener">
            {role.company}
          </a>
        </h3>
        <span className="label">{role.period}</span>
      </div>
      {role.note && <p className="org-note">{role.note}</p>}
      {role.positions.map((position) => (
        <PositionBlock key={position.title} position={position} />
      ))}
    </article>
  );
}

export function Experience() {
  return (
    <Section id="experience" headingId="exp-heading" number="02" title="Experience">
      <div>
        {ROLES.map((role, index) => (
          <Fragment key={role.company}>
            {index > 0 && <Separator className="my-9" />}
            <RoleBlock role={role} />
          </Fragment>
        ))}
      </div>
    </Section>
  );
}
