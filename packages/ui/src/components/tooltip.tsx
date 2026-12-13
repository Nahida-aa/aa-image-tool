import {
  Tooltip as UiTooltip,
  TooltipContent as UiTooltipContent,
  TooltipTrigger as UiTooltipTrigger,
} from "@ui-sdk/solid/tooltip";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";

export const Tooltip = UiTooltip;

export function TooltipTrigger(props: ComponentProps<typeof UiTooltipTrigger>) {
  const rest = omit(props, "class");
  return <UiTooltipTrigger {...rest} class={cn("inline-flex", props.class)} />;
}

export function TooltipContent(props: ComponentProps<typeof UiTooltipContent>) {
  const rest = omit(props, "class");
  return (
    <UiTooltipContent
      {...rest}
      class={cn(
        "z-50 rounded-[var(--control-radius)] border-[length:var(--border-width)] border-[color:var(--surface-border)] bg-[var(--popover-fill)] px-2.5 py-1.5 text-xs text-popover-foreground shadow-control backdrop-blur-[var(--surface-blur)]",
        "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
        "transition-opacity duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
        props.class,
      )}
    />
  );
}
