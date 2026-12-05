import { STATS } from "@/content/profile";

export function Numbers() {
  return (
    <div className="numbers" aria-label="Selected numbers">
      <dl>
        {STATS.map((stat) => (
          <div key={stat.label}>
            <dt>
              {stat.value}
              {stat.suffix && <sup>{stat.suffix}</sup>}
            </dt>
            <dd className="label">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
