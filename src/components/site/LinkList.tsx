import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item";
import type { LinkItem } from "@/content/profile";

export function LinkList({ items }: { items: readonly LinkItem[] }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item.url}>
          <Item render={<a href={item.url} rel="noopener" />}>
            <ItemContent>
              <ItemTitle>{item.title}</ItemTitle>
              <ItemDescription>{item.description}</ItemDescription>
            </ItemContent>
            <ItemActions className="label">
              {item.meta} <span className="arrow">↗</span>
            </ItemActions>
          </Item>
        </li>
      ))}
    </ul>
  );
}
