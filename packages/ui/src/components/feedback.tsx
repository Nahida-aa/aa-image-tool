import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";
import { cn } from "../lib/cn";

export function Skeleton(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, "class");
  return <div class={cn("animate-pulse rounded-md bg-muted", props.class)} {...rest} />;
}

export function Spinner(props: { class?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      class={cn("size-4 animate-spin", props.class)}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}

export function Kbd(props: JSX.HTMLAttributes<HTMLElement>) {
  const rest = omit(props, "class");
  return (
    <kbd
      class={cn(
        "pointer-events-none inline-flex h-5 min-w-5 select-none items-center justify-center rounded-sm border border-border bg-muted px-1 font-mono text-[0.7rem] font-medium text-muted-foreground",
        props.class,
      )}
      {...rest}
    />
  );
}
