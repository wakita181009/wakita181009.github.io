import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Variants reproduce the site's original hand-written button styles.
// `transform` is set through arbitrary properties instead of Tailwind's translate
// utilities because those use the separate `translate` property, which the
// transition list below does not cover.
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center whitespace-nowrap no-underline select-none",
  {
    variants: {
      variant: {
        ink: "border border-solid border-ink hover:text-inherit",
        coffee:
          "border border-solid border-coffee-ink bg-coffee text-coffee-ink hover:text-coffee-ink",
        // On a dark surface the dark edge would vanish, so the border matches the fill.
        "coffee-inverse":
          "border border-solid border-coffee bg-coffee text-coffee-ink hover:text-coffee-ink",
        pill: "rounded-full border border-solid border-rule bg-transparent text-ink-soft [font:inherit] [transition:color_150ms,border-color_150ms] hover:border-ink-soft hover:text-ink",
      },
      size: {
        default:
          "gap-2 rounded-[3px] px-[1.1rem] py-[0.7rem] font-mono text-[0.85rem] [transition:transform_200ms_var(--ease),box-shadow_200ms_var(--ease),background-color_150ms] hover:shadow-[3px_3px_0_var(--ink)] hover:[transform:translate(-2px,-2px)] active:shadow-none active:[transform:translate(0,0)] [&_svg]:size-[1.05em] [&_svg]:flex-none",
        lg: "gap-2 rounded-[3px] px-[1.3rem] py-[0.9rem] font-mono text-[0.95rem] [transition:transform_200ms_var(--ease),box-shadow_200ms_var(--ease),background-color_150ms] hover:shadow-[4px_4px_0_var(--brand)] hover:[transform:translate(-2px,-2px)] active:shadow-none active:[transform:translate(0,0)] [&_svg]:size-[1.05em] [&_svg]:flex-none",
        pill: "px-[0.7rem] py-[0.25rem]",
      },
    },
    defaultVariants: {
      variant: "ink",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "ink",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
