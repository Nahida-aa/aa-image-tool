import { Label as UiLabel } from "@ui-sdk/solid/label";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";

type UiLabelProps = ComponentProps<typeof UiLabel>;

export function Label(props: UiLabelProps) {
  const rest = omit(props, "class");
  return (
    <UiLabel
      {...rest}
      class={cn(
        "text-sm font-medium leading-none select-none",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        props.class,
      )}
    />
  );
}
