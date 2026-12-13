import { ImageIcon, ThemePanel } from "@aa/ui";
import { createRootRoute, Outlet } from "@tanstack/solid-router";

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <div class="flex min-h-dvh flex-col bg-background text-foreground">
      <header class="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card/60 px-4 backdrop-blur-xl">
        <span class="flex size-8 items-center justify-center rounded-[var(--control-radius)] bg-primary text-primary-foreground shadow-control">
          <ImageIcon class="size-4" />
        </span>
        <div class="flex flex-col">
          <span class="text-sm font-semibold leading-tight">aa-image-tool</span>
          <span class="text-xs text-muted-foreground">图片编辑器</span>
        </div>
        <div class="ml-auto flex items-center gap-2">
          <ThemePanel />
        </div>
      </header>
      <div class="min-h-0 flex-1">
        <Outlet />
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div class="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <p class="text-sm font-medium text-muted-foreground">404</p>
      <h1 class="text-2xl font-semibold">页面走丢了</h1>
    </div>
  );
}
