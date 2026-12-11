import { Separator as UiSeparator } from "@ui-sdk/solid/separator";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";

type UiSeparatorProps = ComponentProps<typeof UiSeparator>;

export function Separator(props: UiSeparatorProps) {
  const rest = omit(props, "class", "orientation");
  return (
    <UiSeparator
      orientation={props.orientation}
      class={cn(
        "shrink-0 bg-border",
        props.orientation === "vertical" ? "h-full w-px" : "h-px w-full",
        props.class,
      )}
      {...rest}
    />
  );
}
