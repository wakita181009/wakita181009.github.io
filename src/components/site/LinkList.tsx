import type { LinkItem } from "@/content/profile";

export function LinkList({ items }: { items: readonly LinkItem[] }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item.url}>
          <a href={item.url} rel="noopener">
            <span className="title">{item.title}</span>
            <span className="desc">{item.description}</span>
            <span className="meta label">
              {item.meta} <span className="arrow">↗</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
