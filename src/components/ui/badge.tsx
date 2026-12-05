import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Square-ish mono tags that match the site's .label typography rather than shadcn's pills.
const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1 rounded-[3px] border border-solid px-2 py-0.5 font-mono text-[0.78rem] leading-normal whitespace-nowrap",
  {
    variants: {
      variant: {
        outline: "border-rule text-ink",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  },
);

function Badge({
  className,
  variant = "outline",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">({ className: cn(badgeVariants({ variant }), className) }, props),
    render,
    state: { slot: "badge", variant },
  });
}

export { Badge, badgeVariants };
