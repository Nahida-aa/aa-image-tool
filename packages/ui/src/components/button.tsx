import { Button as UiButton } from "@ui-sdk/solid/button";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";

export const buttonVariants = cva(
  [
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap",
    "rounded-[var(--control-radius)] border-[length:var(--border-width)] border-[color:var(--control-border)]",
    "text-sm font-medium shadow-control",
    "transition-[background-color,color,border-color,box-shadow,transform] duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
    "hover:translate-y-[var(--hover-lift)] hover:rotate-[var(--hover-rotate)] active:scale-[var(--press-scale)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    "data-[pending]:cursor-progress",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline:
          "border-[color:var(--input)] bg-background hover:bg-accent hover:text-accent-foreground",
        ghost:
          "border-transparent bg-transparent shadow-none hover:bg-accent hover:text-accent-foreground",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link: "border-transparent bg-transparent text-primary shadow-none underline-offset-4 hover:translate-y-0 hover:rotate-0 hover:underline",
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
