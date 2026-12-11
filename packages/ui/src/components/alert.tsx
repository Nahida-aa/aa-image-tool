import type { JSX } from "@solidjs/web";
import { cva, type VariantProps } from "class-variance-authority";
import { omit } from "solid-js";
import { cn } from "../lib/cn";

export const alertVariants = cva(
  "relative flex w-full gap-3 rounded-[var(--card-radius)] border-[length:var(--border-width)] p-4 text-sm [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-border bg-card text-card-foreground",
        info: "border-accent bg-accent/60 text-accent-foreground",
        success: "border-success/40 bg-success/10 text-foreground",
        warning: "border-warning/40 bg-warning/10 text-foreground",
        destructive: "border-destructive/40 bg-destructive/10 text-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export type AlertProps = JSX.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof alertVariants>;

export function Alert(props: AlertProps) {
  const rest = omit(props, "class", "variant");
  return (
    <div
      role="alert"
      class={cn(alertVariants({ variant: props.variant }), props.class)}
      {...rest}
    />
  );
}

export function AlertTitle(props: JSX.HTMLAttributes<HTMLHeadingElement>) {
  const rest = omit(props, "class");
  return (
    <h5
      class={cn("mb-1 font-medium leading-none tracking-tight", props.class)}
      {...rest}
    />
  );
}

export function AlertDescription(props: JSX.HTMLAttributes<HTMLParagraphElement>) {
  const rest = omit(props, "class");
  return <div class={cn("text-sm text-muted-foreground", props.class)} {...rest} />;
}
