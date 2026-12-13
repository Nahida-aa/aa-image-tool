import {
  Select as UiSelect,
  SelectContent as UiSelectContent,
  SelectGroup as UiSelectGroup,
  SelectGroupLabel as UiSelectGroupLabel,
  SelectItem as UiSelectItem,
  SelectItemIndicator as UiSelectItemIndicator,
  SelectItemText as UiSelectItemText,
  SelectLabel as UiSelectLabel,
  SelectSeparator as UiSelectSeparator,
  SelectTrigger as UiSelectTrigger,
  SelectValue as UiSelectValue,
} from "@ui-sdk/solid/select";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";
import { CheckIcon } from "./icons";

export const Select = UiSelect;
export const SelectItemText = UiSelectItemText;

export function SelectTrigger(props: ComponentProps<typeof UiSelectTrigger>) {
  const rest = omit(props, "class");
  return (
    <UiSelectTrigger
      {...rest}
      class={cn(
        "flex h-9 w-full items-center justify-between gap-2 rounded-[var(--control-radius)] border-[length:var(--border-width)] border-input bg-background px-3 py-2 text-sm shadow-input",
        "transition-[color,box-shadow,border-color] duration-[var(--motion-fast)] ease-[var(--motion-ease)] outline-none",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        "data-[placeholder]:text-muted-foreground",
        "[&_svg]:size-4 [&_svg]:shrink-0",
        props.class,
      )}
    />
  );
}

export function SelectValue(props: ComponentProps<typeof UiSelectValue>) {
  const rest = omit(props, "class");
  return <UiSelectValue {...rest} class={cn("truncate text-left", props.class)} />;
}

export function SelectContent(props: ComponentProps<typeof UiSelectContent>) {
  const rest = omit(props, "class");
  return (
    <UiSelectContent
      {...rest}
      class={cn(
        "z-50 max-h-(--available-height) min-w-(--anchor-width) overflow-y-auto overscroll-contain",
        "rounded-[var(--card-radius)] border-[length:var(--border-width)] border-[color:var(--surface-border)] bg-[var(--popover-fill)] p-1 text-popover-foreground shadow-card backdrop-blur-[var(--surface-blur)]",
        "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
        "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
        "transition-[scale,opacity] duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
        props.class,
      )}
    />
  );
}

export function SelectItem(props: ComponentProps<typeof UiSelectItem>) {
  const rest = omit(props, "class");
  return (
    <UiSelectItem
      {...rest}
      class={cn(
        "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none",
        "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        props.class,
      )}
    />
  );
}

export function SelectItemIndicator(props: ComponentProps<typeof UiSelectItemIndicator>) {
  const rest = omit(props, "class", "children");
  return (
    <UiSelectItemIndicator {...rest} class={cn("ml-auto", props.class)}>
      {props.children ?? <CheckIcon class="size-4" />}
    </UiSelectItemIndicator>
  );
}

export function SelectLabel(props: ComponentProps<typeof UiSelectLabel>) {
  const rest = omit(props, "class");
  return (
    <UiSelectLabel
      {...rest}
      class={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", props.class)}
    />
  );
}

export function SelectGroup(props: ComponentProps<typeof UiSelectGroup>) {
  return <UiSelectGroup {...props} />;
}

export function SelectGroupLabel(props: ComponentProps<typeof UiSelectGroupLabel>) {
  const rest = omit(props, "class");
  return (
    <UiSelectGroupLabel
      {...rest}
      class={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", props.class)}
    />
  );
}

export function SelectSeparator(props: ComponentProps<typeof UiSelectSeparator>) {
  const rest = omit(props, "class");
  return (
    <UiSelectSeparator {...rest} class={cn("-mx-1 my-1 h-px bg-border", props.class)} />
  );
}
