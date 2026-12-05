import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap select-none [font:inherit]",
  {
    variants: {
      variant: {
        // Same resting look as the old pill button; the pressed state fills in so it reads as "on".
        pill: "rounded-full border border-solid border-rule bg-transparent text-ink-soft [transition:color_150ms,border-color_150ms,background-color_150ms] hover:border-ink-soft hover:text-ink data-pressed:border-ink data-pressed:bg-ink data-pressed:text-paper",
      },
      size: {
        pill: "px-[0.7rem] py-[0.25rem]",
      },
    },
    defaultVariants: {
      variant: "pill",
      size: "pill",
    },
  },
);

function Toggle({
  className,
  variant = "pill",
  size = "pill",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
