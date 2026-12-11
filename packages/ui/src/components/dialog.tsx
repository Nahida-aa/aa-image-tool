import {
  Dialog as UiDialog,
  DialogBackdrop as UiDialogBackdrop,
  DialogClose as UiDialogClose,
  DialogContent as UiDialogContent,
  DialogDescription as UiDialogDescription,
  DialogTitle as UiDialogTitle,
  DialogTrigger as UiDialogTrigger,
} from "@ui-sdk/solid/dialog";
import { type ComponentProps, omit } from "solid-js";
import { cn } from "../lib/cn";

export const Dialog = UiDialog;

export function DialogTrigger(props: ComponentProps<typeof UiDialogTrigger>) {
  const rest = omit(props, "class");
  return (
    <UiDialogTrigger
      {...rest}
      class={cn(
        "inline-flex h-9 items-center justify-center gap-2 rounded-[var(--control-radius)] border-[length:var(--border-width)] border-input bg-background px-4 text-sm font-medium shadow-input",
        "transition-[background-color,color,border-color,box-shadow,transform] duration-[var(--motion-fast)] ease-[var(--motion-ease)] hover:bg-accent hover:text-accent-foreground",
        props.class,
      )}
    />
  );
}

export function DialogBackdrop(props: ComponentProps<typeof UiDialogBackdrop>) {
  const rest = omit(props, "class");
  return (
    <UiDialogBackdrop
      {...rest}
      class={cn(
        "backdrop-blur-[2px] transition-opacity duration-150",
        "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
        props.class,
      )}
    />
  );
}

export function DialogContent(props: ComponentProps<typeof UiDialogContent>) {
  const rest = omit(props, "class");
  return (
    <UiDialogContent
      {...rest}
      class={cn(
        "max-w-lg gap-4 rounded-[var(--card-radius)] border-[length:var(--border-width)] bg-[var(--popover-fill)] p-6 text-popover-foreground shadow-card backdrop-blur-[var(--surface-blur)]",
        "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
        "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
        "transition-[scale,opacity] duration-[var(--motion-base)] ease-[var(--motion-ease)]",
        props.class,
      )}
    />
  );
}

export function DialogTitle(props: ComponentProps<typeof UiDialogTitle>) {
  const rest = omit(props, "class");
  return (
    <UiDialogTitle
      {...rest}
      class={cn("text-lg font-semibold leading-none tracking-tight", props.class)}
    />
  );
}

export function DialogDescription(props: ComponentProps<typeof UiDialogDescription>) {
  const rest = omit(props, "class");
  return (
    <UiDialogDescription
      {...rest}
      class={cn("text-sm text-muted-foreground", props.class)}
    />
  );
}

export function DialogClose(props: ComponentProps<typeof UiDialogClose>) {
  const rest = omit(props, "class");
  return (
    <UiDialogClose
      {...rest}
      class={cn(
        "inline-flex h-9 items-center justify-center rounded-[var(--control-radius)] border-[length:var(--border-width)] border-input bg-background px-4 text-sm font-medium",
        "transition-[background-color,color,border-color,box-shadow] duration-[var(--motion-fast)] ease-[var(--motion-ease)] hover:bg-accent hover:text-accent-foreground",
        props.class,
      )}
    />
  );
}
