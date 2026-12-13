import type { JSX } from "@solidjs/web";
import { cva, type VariantProps } from "class-variance-authority";
import { omit } from "solid-js";
import { cn } from "../lib/cn";

/**
 * Three link treatments, all on normal body text:
 *
 *   link  underline at rest, turns blue on hover
 *   text  no underline, gains one on hover, colour unchanged
 *   nav   no underline, turns blue on hover, still no underline
 *
 * Use `Button variant="link"` for a `<button>` that merely looks like a link.
 *
 * The base stays `inline` (not `inline-flex`) so a long link still wraps with
 * the surrounding paragraph; an optional leading icon is aligned to the text
 * baseline instead of forming a flex box.
 */
export const linkVariants = cva(
  [
    "inline text-inherit no-underline transition-[color,text-decoration-color]",
    "duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
    "[&_svg]:inline-block [&_svg]:size-[1em] [&_svg]:align-[-0.125em] [&_svg]:me-1",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  ],
  {
    variants: {
      variant: {
        // `decoration-current` follows the text colour, so the line turns blue
        // with the text instead of staying ink coloured.
        link: "underline decoration-current underline-offset-[3px] hover:text-[color:var(--link)]",
        text: "underline-offset-[3px] hover:underline hover:decoration-current",
        nav: "hover:text-[color:var(--link)]",
      },
    },
    defaultVariants: { variant: "link" },
  },
);

export type LinkVariantProps = VariantProps<typeof linkVariants>;

export type LinkProps = JSX.AnchorHTMLAttributes<HTMLAnchorElement> & LinkVariantProps;

export function Link(props: LinkProps) {
  const rest = omit(props, "class", "variant");
  return (
    <a
      class={cn(
        linkVariants({ variant: props.variant }),
        props.class as string | undefined,
      )}
      {...rest}
    />
  );
}
