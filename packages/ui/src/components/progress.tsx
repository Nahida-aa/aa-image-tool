import {
  Progress as UiProgress,
  ProgressIndicator as UiProgressIndicator,
  ProgressLabel as UiProgressLabel,
  ProgressTrack as UiProgressTrack,
  ProgressValue as UiProgressValue,
} from "@ui-sdk/solid/progress";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";

export function Progress(props: ComponentProps<typeof UiProgress>) {
  const rest = omit(props, "class");
  return <UiProgress {...rest} class={cn("flex w-full flex-col gap-1.5", props.class)} />;
}

export function ProgressTrack(props: ComponentProps<typeof UiProgressTrack>) {
  const rest = omit(props, "class");
  return (
    <UiProgressTrack
      {...rest}
      class={cn("h-2 w-full overflow-hidden rounded-full bg-muted", props.class)}
    />
  );
}

export function ProgressIndicator(props: ComponentProps<typeof UiProgressIndicator>) {
  const rest = omit(props, "class");
  return (
    <UiProgressIndicator
      {...rest}
      class={cn(
        "h-full rounded-full bg-primary transition-[width] duration-[var(--motion-base)] ease-[var(--motion-ease)]",
        props.class,
      )}
    />
  );
}

export function ProgressLabel(props: ComponentProps<typeof UiProgressLabel>) {
  const rest = omit(props, "class");
  return (
    <UiProgressLabel
      {...rest}
      class={cn("flex items-center justify-between text-sm font-medium", props.class)}
    />
  );
}

export function ProgressValue(props: ComponentProps<typeof UiProgressValue>) {
  const rest = omit(props, "class");
  return (
    <UiProgressValue
      {...rest}
      class={cn("text-sm tabular-nums text-muted-foreground", props.class)}
    />
  );
}
