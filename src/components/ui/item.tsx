import type { ComponentProps } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "@/lib/utils";

// Reproduces the site's original project/writing rows instead of shadcn's rounded card look.
// Hover nudges the row with padding-left on purpose: the content slides while the
// background stays full width, which a transform would not do.
function Item({ className, render, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "group/item flex items-center gap-x-6 gap-y-1 px-1 py-[1.4rem] no-underline [transition:padding-left_250ms_var(--ease),background-color_200ms] max-[760px]:flex-col max-[760px]:items-start [a]:hover:bg-paper-raised [a]:hover:pl-4 [a]:hover:text-inherit",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "item" },
  });
}

function ItemContent({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="item-content"
      className={cn("flex flex-1 flex-col gap-1", className)}
      {...props}
    />
  );
}

function ItemTitle({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="item-title"
      className={cn(
        "text-[1.3rem] leading-[1.3] font-medium transition-colors duration-150 group-hover/item:text-brand",
        className,
      )}
      {...props}
    />
  );
}

function ItemDescription({ className, ...props }: ComponentProps<"span">) {
  return (
    <span data-slot="item-description" className={cn("text-ink-soft", className)} {...props} />
  );
}

function ItemActions({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="item-actions"
      className={cn("flex items-center gap-2 text-right max-[760px]:text-left", className)}
      {...props}
    />
  );
}

export { Item, ItemActions, ItemContent, ItemDescription, ItemTitle };
