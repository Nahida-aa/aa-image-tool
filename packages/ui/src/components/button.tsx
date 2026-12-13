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
        /* Solid faces keep their hue and only shift lightness on hover; the
           shift is a token (% tint) so a bright palette such as Bilibili Toy
           does not need a hand-picked second yellow. */
        default:
          "bg-primary text-primary-foreground shadow-control tint-on-hover [--tint-base:var(--primary)] liftable",
        secondary:
          "bg-secondary text-secondary-foreground shadow-control tint-on-hover [--tint-base:var(--secondary)] liftable",
        outline:
          "border-[color:var(--surface-border)] bg-[var(--card-fill)] shadow-control face-tint-on-hover liftable",
        /* No shadow, so no base plate: ghost and link stay flat and keep their
           glyphs in place while pressed. */
        ghost:
          "border-transparent bg-transparent ghost-hover [--press-x:0px] [--press-y:0px]",
        destructive:
          "bg-destructive text-destructive-foreground shadow-control tint-on-hover [--tint-base:var(--destructive)] liftable",
        /* Matches the `link` anchor treatment so a link-looking button and a
           real link are indistinguishable at rest. */
        link: "border-transparent bg-transparent text-inherit underline decoration-current underline-offset-[3px] hover:text-[color:var(--link)] [--press-x:0px] [--press-y:0px]",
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
