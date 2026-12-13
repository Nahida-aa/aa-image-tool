import {
  GithubIcon,
  ImageIcon,
  LayersIcon,
  PaletteIcon,
  SparklesIcon,
  ThemeDecoration,
  ThemePanel,
} from "@aa/ui";
import type { JSX } from "@solidjs/web";
import { Link } from "@tanstack/solid-router";
import { For } from "solid-js";

const nav = [
  { to: "/", label: "Overview", icon: SparklesIcon },
  { to: "/components", label: "Components", icon: LayersIcon },
  { to: "/themes", label: "Themes", icon: PaletteIcon },
] as const;

export function AppShell(props: { children: JSX.Element }) {
  return (
    <div class="relative min-h-dvh text-foreground">
      <ThemeDecoration />

      <div class="relative z-10">
        <aside class="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-card/60 backdrop-blur-xl md:flex">
          <Link to="/" class="no-underline flex items-center gap-3 px-5 py-5">
            <span class="flex size-9 items-center justify-center rounded-[var(--control-radius)] bg-primary text-primary-foreground shadow-control">
              <ImageIcon class="size-5" />
            </span>
            <span class="flex flex-col">
              <span class="text-sm font-semibold leading-tight">aa-image-tool</span>
              <span class="text-xs text-muted-foreground">UI foundation</span>
            </span>
          </Link>

          <nav class="flex flex-1 flex-col gap-1 px-3 py-2">
            <p class="px-2 pb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Workspace
            </p>
            <For each={nav}>
              {(item) => (
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  class="no-underline flex items-center gap-2.5 rounded-[var(--control-radius)] px-2.5 py-2 text-sm font-medium text-muted-foreground transition-[background-color,color] duration-[var(--motion-fast)] ease-[var(--motion-ease)] hover:bg-accent hover:text-accent-foreground"
                  activeProps={{
                    class: "bg-accent text-accent-foreground",
                  }}
                >
                  <item.icon class="size-4" />
                  {item.label}
                </Link>
              )}
            </For>
          </nav>

          <div class="flex flex-col gap-2 border-t border-border p-3 text-xs text-muted-foreground">
            <a
              href="https://github.com/Nahida-aa/aa-image-tool"
              target="_blank"
              rel="noreferrer"
              class="no-underline flex items-center gap-2 rounded-[var(--control-radius)] px-2 py-1.5 transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <GithubIcon class="size-4" />
              Nahida-aa/aa-image-tool
            </a>
            <p class="px-2">Solid 2 · TanStack Router · ui-sdk</p>
          </div>
        </aside>

        <div class="md:pl-64">
          <header class="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/75 px-4 backdrop-blur-xl md:px-8">
            <Link to="/" class="no-underline flex items-center gap-2 md:hidden">
              <span class="flex size-8 items-center justify-center rounded-[var(--control-radius)] bg-primary text-primary-foreground">
                <ImageIcon class="size-4" />
              </span>
              <span class="text-sm font-semibold">aa-image-tool</span>
            </Link>
            <div class="ml-auto flex items-center gap-2">
              <ThemePanel />
            </div>
          </header>

          <nav class="flex gap-1 overflow-x-auto border-b border-border px-4 py-2 md:hidden">
            <For each={nav}>
              {(item) => (
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  class="no-underline whitespace-nowrap rounded-[var(--control-radius)] px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  activeProps={{ class: "bg-accent text-accent-foreground" }}
                >
                  {item.label}
                </Link>
              )}
            </For>
          </nav>

          <main class="mx-auto w-full max-w-6xl px-4 py-8 md:px-8 md:py-10">
            {props.children}
          </main>
        </div>
      </div>
    </div>
  );
}
