import { Input as UiInput } from "@ui-sdk/solid/input";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";
import { fieldStyles } from "./field";

const inputStyles = [
  fieldStyles,
  "h-9 min-w-0 px-3 py-1",
  "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
].join(" ");

type UiInputProps = ComponentProps<typeof UiInput>;

export function Input(props: UiInputProps) {
  const rest = omit(props, "class");
  return <UiInput {...rest} class={cn(inputStyles, props.class)} />;
}

export { inputStyles };
