import { Button } from "@aa/ui";
import { createRootRoute, Outlet } from "@tanstack/solid-router";
import { AppShell } from "../components/app-shell";

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}

function NotFound() {
  return (
    <div class="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <p class="text-sm font-medium text-muted-foreground">404</p>
      <h1 class="text-2xl font-semibold">页面走丢了</h1>
      <Button
        variant="outline"
        onClick={() => {
          window.location.href = "/";
        }}
      >
        回到首页
      </Button>
    </div>
  );
}
