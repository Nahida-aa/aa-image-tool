import { Textarea as UiTextarea } from "@ui-sdk/solid/textarea";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";
import { fieldStyles } from "./field";

const textareaStyles = [fieldStyles, "min-h-20 px-3 py-2"].join(" ");

type UiTextareaProps = ComponentProps<typeof UiTextarea>;

export function Textarea(props: UiTextareaProps) {
  const rest = omit(props, "class");
  return <UiTextarea {...rest} class={cn(textareaStyles, props.class)} />;
}
