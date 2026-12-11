import { Input as UiInput } from "@ui-sdk/solid/input";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";

const inputStyles = [
  "h-9 w-full min-w-0 rounded-[var(--control-radius)] border-[length:var(--border-width)] border-input bg-background px-3 py-1 text-sm",
  "text-foreground shadow-input transition-[color,box-shadow,border-color] duration-[var(--motion-fast)] ease-[var(--motion-ease)] outline-none",
  "placeholder:text-muted-foreground",
  "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30",
  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  "data-[invalid]:border-destructive data-[invalid]:ring-destructive/20",
  "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
].join(" ");

type UiInputProps = ComponentProps<typeof UiInput>;

export function Input(props: UiInputProps) {
  const rest = omit(props, "class");
  return <UiInput {...rest} class={cn(inputStyles, props.class)} />;
}

export { inputStyles };
