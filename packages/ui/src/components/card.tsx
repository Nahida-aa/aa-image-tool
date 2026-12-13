import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";
import { cn } from "../lib/cn";

type DivProps = JSX.HTMLAttributes<HTMLDivElement>;

export function Card(props: DivProps) {
  const rest = omit(props, "class");
  return (
    <div
      class={cn(
        "rounded-[var(--card-radius)] border-[length:var(--border-width)] border-[color:var(--surface-border)] bg-[var(--card-fill)] text-card-foreground shadow-card backdrop-blur-[var(--surface-blur)]",
        props.class,
      )}
      {...rest}
    />
  );
}

export function CardHeader(props: DivProps) {
  const rest = omit(props, "class");
  return <div class={cn("flex flex-col gap-1.5 p-5", props.class)} {...rest} />;
}

export function CardTitle(props: JSX.HTMLAttributes<HTMLHeadingElement>) {
  const rest = omit(props, "class");
  return (
    <h3
      class={cn("text-base font-semibold leading-none tracking-tight", props.class)}
      {...rest}
    />
  );
}

export function CardDescription(props: JSX.HTMLAttributes<HTMLParagraphElement>) {
  const rest = omit(props, "class");
  return <p class={cn("text-sm text-muted-foreground", props.class)} {...rest} />;
}

export function CardContent(props: DivProps) {
  const rest = omit(props, "class");
  return <div class={cn("p-5 pt-0", props.class)} {...rest} />;
}

export function CardFooter(props: DivProps) {
  const rest = omit(props, "class");
  return <div class={cn("flex items-center gap-2 p-5 pt-0", props.class)} {...rest} />;
}
