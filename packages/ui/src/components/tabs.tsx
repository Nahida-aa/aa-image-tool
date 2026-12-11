import {
  Tabs as UiTabs,
  TabsIndicator as UiTabsIndicator,
  TabsList as UiTabsList,
  TabsPanel as UiTabsPanel,
  TabsTab as UiTabsTab,
} from "@ui-sdk/solid/tabs";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";

export function Tabs(props: ComponentProps<typeof UiTabs>) {
  const rest = omit(props, "class");
  return <UiTabs {...rest} class={cn("flex flex-col gap-3", props.class)} />;
}

export function TabsList(props: ComponentProps<typeof UiTabsList>) {
  const rest = omit(props, "class");
  return (
    <UiTabsList
      {...rest}
      class={cn(
        "inline-flex h-9 w-fit items-center justify-center rounded-[var(--control-radius)] bg-muted p-1 text-muted-foreground",
        props.class,
      )}
    />
  );
}

export function TabsTab(props: ComponentProps<typeof UiTabsTab>) {
  const rest = omit(props, "class");
  return (
    <UiTabsTab
      {...rest}
      class={cn(
        "inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-[calc(var(--control-radius)*0.8)] px-3 py-1 text-sm font-medium",
        "transition-[color,background-color,box-shadow] duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
        "hover:text-foreground disabled:pointer-events-none disabled:opacity-50",
        "data-[selected]:bg-background data-[selected]:text-foreground data-[selected]:shadow-sm",
        props.class,
      )}
    />
  );
}

export function TabsPanel(props: ComponentProps<typeof UiTabsPanel>) {
  const rest = omit(props, "class");
  return (
    <UiTabsPanel {...rest} class={cn("outline-none data-[hidden]:hidden", props.class)} />
  );
}

export function TabsIndicator(props: ComponentProps<typeof UiTabsIndicator>) {
  const rest = omit(props, "class");
  return (
    <UiTabsIndicator
      {...rest}
      class={cn(
        "absolute z-[-1] rounded-[calc(var(--control-radius)*0.8)] bg-background shadow-sm transition-all duration-[var(--motion-base)] ease-[var(--motion-ease)]",
        "top-(--tabs-indicator-top) left-(--tabs-indicator-left) h-(--tabs-indicator-height) w-(--tabs-indicator-width)",
        "data-[activation-direction=none]:transition-none",
        props.class,
      )}
    />
  );
}
