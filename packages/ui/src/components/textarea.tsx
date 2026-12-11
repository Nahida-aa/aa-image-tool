import { Textarea as UiTextarea } from "@ui-sdk/solid/textarea";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";

const textareaStyles = [
  "min-h-20 w-full rounded-[var(--control-radius)] border-[length:var(--border-width)] border-input bg-background px-3 py-2 text-sm",
  "text-foreground shadow-input transition-[color,box-shadow,border-color] duration-[var(--motion-fast)] ease-[var(--motion-ease)] outline-none",
  "placeholder:text-muted-foreground",
  "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30",
  "disabled:cursor-not-allowed disabled:opacity-50",
].join(" ");

type UiTextareaProps = ComponentProps<typeof UiTextarea>;

export function Textarea(props: UiTextareaProps) {
  const rest = omit(props, "class");
  return <UiTextarea {...rest} class={cn(textareaStyles, props.class)} />;
}
