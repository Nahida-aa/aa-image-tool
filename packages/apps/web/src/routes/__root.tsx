import {
  Button,
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DownloadIcon,
  ImageIcon,
  SettingsIcon,
  ThemeSwitcher,
  UploadIcon,
  useTheme,
} from "@aa/ui";
import { createRootRoute, Outlet } from "@tanstack/solid-router";
import { createSignal } from "solid-js";
import { hasImage, setExportRequested, setImportRequested } from "../lib/editor-actions";

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  const theme = useTheme();
  const [settingsOpen, setSettingsOpen] = createSignal(false);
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
          <Button
            variant="ghost"
            size="icon"
            aria-label="导入图片"
            onClick={() => setImportRequested((value) => value + 1)}
          >
            <UploadIcon class="size-4 text-muted-foreground" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="导出图片"
            disabled={!hasImage()}
            onClick={() => setExportRequested((value) => value + 1)}
          >
            <DownloadIcon class="size-4 text-muted-foreground" />
          </Button>
          <Dialog open={settingsOpen()} onOpenChange={setSettingsOpen}>
            <Button
              variant="ghost"
              size="icon"
              aria-label="设置"
              onClick={() => setSettingsOpen(true)}
            >
              <SettingsIcon class="size-4 text-muted-foreground" />
            </Button>
            <DialogBackdrop />
            <DialogContent class="w-[min(56rem,calc(100vw-2rem))] max-w-none gap-5 overflow-hidden p-5 sm:p-6">
              <div class="flex flex-col gap-1.5">
                <DialogTitle>设置</DialogTitle>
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
                  {theme.palette().label} · {theme.style().label} ·{" "}
                  {theme.personality().label} · {theme.mode().label}
                </span>
                <DialogClose class="shrink-0">完成</DialogClose>
              </div>
            </DialogContent>
          </Dialog>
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
