import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";
import { cn } from "../lib/cn";

export type LinkProps = JSX.AnchorHTMLAttributes<HTMLAnchorElement>;

/**
 * Inline text link (an `<a>` that navigates). Use `Button variant="link"` for
 * a button that merely looks like one.
 */
export function Link(props: LinkProps) {
  const rest = omit(props, "class");
  return (
    <a
      class={cn(
        "inline-flex items-center gap-1 font-medium text-[color:var(--link)] underline decoration-1 underline-offset-[3px]",
        "transition-[text-decoration-thickness,color] duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
        "hover:decoration-2",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        props.class as string | undefined,
      )}
      {...rest}
    />
  );
}
