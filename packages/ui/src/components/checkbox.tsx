import {
  Checkbox as UiCheckbox,
  CheckboxIndicator as UiCheckboxIndicator,
} from "@ui-sdk/solid/checkbox";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";
import { CheckIcon } from "./icons";

type UiCheckboxProps = ComponentProps<typeof UiCheckbox>;

export function Checkbox(props: UiCheckboxProps) {
  const rest = omit(props, "class");
  return (
    <UiCheckbox
      {...rest}
      class={cn(
        "inline-flex size-4 shrink-0 items-center justify-center rounded-[calc(var(--control-radius)*0.6)] border-[length:var(--border-width)] border-[color:var(--surface-border)] bg-background text-primary-foreground",
        "transition-[color,box-shadow,border-color,background-color,transform] duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
        "active:scale-[var(--press-scale)]",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30",
        "data-[checked]:border-primary data-[checked]:bg-primary",
        "data-[indeterminate]:border-primary data-[indeterminate]:bg-primary",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        props.class,
      )}
    />
  );
}

type UiCheckboxIndicatorProps = ComponentProps<typeof UiCheckboxIndicator>;

export function CheckboxIndicator(props: UiCheckboxIndicatorProps) {
  const rest = omit(props, "class", "children");
  return (
    <UiCheckboxIndicator
      {...rest}
      class={cn("flex items-center justify-center [&_svg]:size-3.5", props.class)}
    >
      {props.children ?? <CheckIcon />}
    </UiCheckboxIndicator>
  );
}
