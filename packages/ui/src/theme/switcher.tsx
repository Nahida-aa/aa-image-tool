import type { JSX } from "@solidjs/web";
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/solid/segmented-control";
import { For, Show } from "solid-js";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../components/dialog";
import { CheckIcon, MoonIcon, PaletteIcon, SunIcon } from "../components/icons";
import { cn } from "../lib/cn";
import { useTheme } from "./provider";
import type { PaletteSwatch } from "./themes";

const transition =
  "transition-[background-color,color,border-color,box-shadow,transform] duration-[var(--motion-fast)] ease-[var(--motion-ease)]";

function Option(props: {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  title: string;
  description?: string;
  children?: JSX.Element;
}) {
  return (
    <button
      type="button"
      onClick={props.onClick}
      disabled={props.disabled}
      aria-pressed={props.active ? "true" : "false"}
      class={cn(
        "relative flex flex-col gap-2 rounded-[var(--control-radius)] border-[length:var(--border-width)] p-3 text-left",
        transition,
        props.active
          ? "border-primary bg-primary/10 text-foreground shadow-control"
          : "border-border bg-card/40 hover:bg-accent/60",
        props.disabled && "cursor-not-allowed opacity-45",
      )}
    >
      {props.children}
      <span class="flex items-center gap-1.5 text-sm font-medium">
        {props.title}
        <Show when={props.active}>
          <CheckIcon class="size-3.5 shrink-0 text-primary" />
        </Show>
      </span>
      <Show when={props.description}>
        <span class="text-xs leading-snug text-muted-foreground">
          {props.description}
        </span>
      </Show>
    </button>
  );
}

function Swatches(props: { colors: PaletteSwatch }) {
  return (
    <span class="flex -space-x-1.5">
      <For each={props.colors}>
        {(color) => (
          <span
            class="size-5 rounded-full border border-border"
            style={{ "background-color": color }}
          />
        )}
      </For>
    </span>
  );
}

function Section(props: { title: string; hint: string; children: JSX.Element }) {
  return (
    <section class="flex flex-col gap-2">
      <div class="flex items-baseline gap-2">
        <h3 class="text-sm font-semibold">{props.title}</h3>
        <span class="text-xs text-muted-foreground">{props.hint}</span>
      </div>
      {props.children}
    </section>
  );
}

/** Inline controls for every theme dimension. */
export function ThemeSwitcher(props: { class?: string }) {
  const theme = useTheme();

  return (
    <div class={cn("flex flex-col gap-5", props.class)}>
      <Section title="Palette" hint="颜色">
        <div class="grid gap-2 sm:grid-cols-3">
          <For each={theme.palettes}>
            {(palette) => (
              <Option
                active={theme.palette().id === palette.id}
                onClick={() => theme.setPalette(palette.id)}
                title={palette.label}
                description={palette.blurb}
              >
                <span class="flex items-center gap-1">
                  <Swatches colors={palette.preview.light} />
                  <span class="text-muted-foreground">/</span>
                  <Swatches colors={palette.preview.dark} />
                </span>
              </Option>
            )}
          </For>
        </div>
      </Section>

      <Section title="Flavor" hint="仅深色模式，Catppuccin 专属">
        <div class="grid gap-2 sm:grid-cols-3">
          <For each={theme.flavors}>
            {(flavor) => (
              <Option
                active={
                  theme.palette().id === "catppuccin" && theme.flavor().id === flavor.id
                }
                disabled={theme.palette().id !== "catppuccin"}
                onClick={() => theme.setFlavor(flavor.id)}
                title={flavor.label}
                description={flavor.blurb}
              >
                <Swatches colors={flavor.preview} />
              </Option>
            )}
          </For>
        </div>
      </Section>

      <Section title="Style" hint="圆角、边框、阴影、表面">
        <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <For each={theme.styles}>
            {(style) => (
              <Option
                active={theme.style().id === style.id}
                onClick={() => theme.setStyle(style.id)}
                title={style.label}
                description={style.blurb}
              >
                <span
                  class="mb-1 block h-10 w-full"
                  style={{
                    "border-radius": style.preview.radius,
                    "border-width": style.preview.borderWidth,
                    "border-color": "var(--foreground)",
                    "box-shadow": style.preview.shadow,
                    "background-color": "var(--card-fill)",
                  }}
                />
              </Option>
            )}
          </For>
        </div>
      </Section>

      <Section title="Personality" hint="动效、装饰、文案语气">
        <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          <For each={theme.personalities}>
            {(personality) => (
              <Option
                active={theme.personality().id === personality.id}
                onClick={() => theme.setPersonality(personality.id)}
                title={personality.label}
                description={`${personality.blurb} ${personality.motion}`}
              >
                <span class="text-xs italic text-muted-foreground">
                  “{personality.tone.tagline}”
                </span>
              </Option>
            )}
          </For>
        </div>
      </Section>

      <Section title="Mode" hint="明暗">
        <SegmentedControl
          aria-label="Appearance mode"
          value={theme.mode().id}
          onValueChange={(next) => next && theme.setMode(next)}
          class="flex h-9 w-fit items-center gap-1 rounded-[var(--control-radius)] bg-muted p-1"
        >
          <For each={theme.modes}>
            {(mode) => (
              <SegmentedControlItem
                value={mode.id}
                class={cn(
                  "flex items-center gap-1.5 rounded-[calc(var(--control-radius)*0.8)] px-3 py-1 text-sm font-medium text-muted-foreground",
                  transition,
                  "hover:text-foreground data-[checked]:bg-background data-[checked]:text-foreground data-[checked]:shadow-sm",
                )}
              >
                <Show when={mode.id === "light"}>
                  <SunIcon class="size-3.5" />
                </Show>
                <Show when={mode.id === "dark"}>
                  <MoonIcon class="size-3.5" />
                </Show>
                {mode.label}
              </SegmentedControlItem>
            )}
          </For>
        </SegmentedControl>
      </Section>
    </div>
  );
}

/** Compact header trigger that opens every theme control in a dialog. */
export function ThemePanel(props: { class?: string }) {
  const theme = useTheme();

  const summary = () =>
    `${theme.palette().label} · ${theme.style().label} · ${theme.mode().label}`;

  return (
    <Dialog>
      <DialogTrigger class={cn("h-9 gap-2 px-3", props.class)}>
        <PaletteIcon class="size-4 text-muted-foreground" />
        <span class="max-w-[16rem] truncate text-sm">{summary()}</span>
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent class="w-[min(56rem,calc(100vw-2rem))] max-w-none gap-5 overflow-hidden p-5 sm:p-6">
        <div class="flex flex-col gap-1.5">
          <DialogTitle>主题设置</DialogTitle>
          <DialogDescription>
            Palette（颜色）、Style（形态）、Personality（性格）与 Mode（明暗）
            互相独立，可以任意组合。
          </DialogDescription>
        </div>
        <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
          <ThemeSwitcher />
        </div>
        <div class="flex items-center justify-between gap-2">
          <span class="truncate text-xs text-muted-foreground">
            {theme.palette().label} · {theme.style().label} · {theme.personality().label}{" "}
            · {theme.mode().label}
          </span>
          <DialogClose class="shrink-0">完成</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Soft background decoration whose strength comes from the personality. */
export function ThemeDecoration() {
  return (
    <div
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ opacity: "var(--decor-opacity)" }}
    >
      <div class="absolute -left-32 top-20 size-[28rem] rounded-full bg-primary blur-[var(--decor-blur)]" />
      <div class="absolute -right-24 top-1/3 size-[22rem] rounded-full bg-secondary blur-[var(--decor-blur)]" />
      <div class="absolute bottom-[-10rem] left-1/3 size-[26rem] rounded-full bg-accent blur-[var(--decor-blur)]" />
    </div>
  );
}
