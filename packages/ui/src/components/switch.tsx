import { Switch as UiSwitch, SwitchThumb as UiSwitchThumb } from "@ui-sdk/solid/switch";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";

type UiSwitchProps = ComponentProps<typeof UiSwitch>;
type UiSwitchThumbProps = ComponentProps<typeof UiSwitchThumb>;

export function Switch(props: UiSwitchProps) {
  const rest = omit(props, "class");
  return (
    <UiSwitch
      {...rest}
      class={cn(
        "inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-[length:var(--border-width)] border-[color:var(--control-border)] bg-input p-0.5 shadow-input",
        "transition-[background-color,border-color,box-shadow] duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "data-[checked]:bg-primary",
        "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
        props.class,
      )}
    />
  );
}

export function SwitchThumb(props: UiSwitchThumbProps) {
  const rest = omit(props, "class");
  return (
    <UiSwitchThumb
      {...rest}
      class={cn(
        "pointer-events-none block size-4 rounded-full bg-background shadow-sm",
        "transition-transform duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
        "data-[checked]:translate-x-4",
        props.class,
      )}
    />
  );
}
