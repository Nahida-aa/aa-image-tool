import { Button as UiButton } from "@ui-sdk/solid/button";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap",
    "rounded-[var(--control-radius)] border-[length:var(--border-width)] border-[color:var(--control-border)]",
    "text-sm font-medium pressable",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    "data-[pending]:cursor-progress",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-control hover:bg-primary/90 liftable",
        secondary:
          "bg-secondary text-secondary-foreground shadow-control hover:bg-secondary/80 liftable",
        outline:
          "border-[color:var(--outline-border)] bg-[var(--card-fill)] shadow-control hover:bg-accent hover:text-accent-foreground liftable",
        /* No shadow, so no base plate: ghost and link stay flat and keep their
           glyphs in place while pressed. */
        ghost:
          "border-transparent bg-transparent hover:bg-accent hover:text-accent-foreground [--press-x:0px] [--press-y:0px]",
        destructive:
          "bg-destructive text-destructive-foreground shadow-control hover:bg-destructive/90 liftable",
        link: "border-transparent bg-transparent text-[color:var(--link)] underline-offset-4 hover:underline [--press-x:0px] [--press-y:0px]",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        default: "h-9 px-4 py-2",
        lg: "h-10 px-6 text-base",
        icon: "size-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
type UiButtonProps = ComponentProps<typeof UiButton>;

export type ButtonProps = UiButtonProps & ButtonVariantProps;

/** Themed wrapper over ui-sdk's Button (pending state, focusability, forms). */
export function Button(props: ButtonProps) {
  const rest = omit(props, "class", "variant", "size");
  return (
    <UiButton
      {...rest}
      class={cn(
        buttonVariants({ variant: props.variant, size: props.size }),
        props.class as string | undefined,
      )}
    />
  );
}
