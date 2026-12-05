import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap select-none [font:inherit]",
  {
    variants: {
      variant: {
        // No pressed fill: in the dark theme --ink is the light color, so a filled
        // "on" state would put a bright pill on a dark page. The label shows the state.
        pill: "rounded-full border border-solid border-rule bg-transparent text-ink-soft [transition:color_150ms,border-color_150ms] hover:border-ink-soft hover:text-ink",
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
