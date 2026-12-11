import type { JSX } from "@solidjs/web";
import { cva, type VariantProps } from "class-variance-authority";
import { omit } from "solid-js";
import { cn } from "../lib/cn";

export const badgeVariants = cva(
  [
    "inline-flex items-center gap-1 rounded-full border-[length:var(--border-width)] px-2 py-0.5 text-xs font-medium leading-none",
    "transition-[background-color,color,border-color] duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-border text-foreground",
        muted: "border-transparent bg-muted text-muted-foreground",
        success: "border-transparent bg-success text-success-foreground",
        warning: "border-transparent bg-warning text-warning-foreground",
        destructive: "border-transparent bg-destructive text-destructive-foreground",
        accent: "border-transparent bg-accent text-accent-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export type BadgeProps = JSX.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

export function Badge(props: BadgeProps) {
  const rest = omit(props, "class", "variant");
  return (
    <span class={cn(badgeVariants({ variant: props.variant }), props.class)} {...rest} />
  );
}
