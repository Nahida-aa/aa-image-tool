import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  cn,
  Input,
  MODES,
  PALETTES,
  PERSONALITIES,
  Progress,
  ProgressIndicator,
  ProgressTrack,
  STYLES,
  ThemeSwitcher,
  useTheme,
} from "@aa/ui";
import { createFileRoute } from "@tanstack/solid-router";
import { For, Show } from "solid-js";

export const Route = createFileRoute("/themes")({
  component: ThemesPage,
});

const colorTokens = [
  "--background",
  "--card",
  "--popover",
  "--primary",
  "--secondary",
  "--muted",
  "--accent",
  "--destructive",
  "--success",
  "--warning",
  "--border",
  "--link",
] as const;

const styleTokens = [
  "--card-radius",
  "--control-radius",
  "--border-width",
  "--card-shadow",
  "--control-shadow",
  "--surface-border",
  "--field-shadow",
  "--field-focus-width",
  "--field-focus-color",
  "--field-focus-offset",
  "--hover-tint",
  "--hover-face",
  "--lift-x",
  "--lift-y",
  "--press-x",
  "--press-y",
  "--press-card-x",
  "--press-card-y",
  "--surface-blur",
  "--card-fill",
] as const;

const personalityTokens = [
  "--motion-fast",
  "--motion-base",
  "--motion-ease",
  "--press-scale",
  "--decor-opacity",
] as const;

const combos = [
  {
    name: "Bilibili Toy",
    note: "Playful + Neo-Brutalism",
    palette: "bilibili-toy",
    style: "neo-brutalism",
    personality: "playful",
    mode: "system",
  },
  {
    name: "企业指挥台",
    note: "Serious + Minimal",
    palette: "neutral",
    style: "minimal",
    personality: "serious",
    mode: "dark",
  },
  {
    name: "轻松简洁",
    note: "Playful + Minimal",
    palette: "catppuccin",
    style: "minimal",
    personality: "playful",
    mode: "light",
  },
  {
    name: "精致留白",
    note: "Elegant + Soft UI",
    palette: "neutral",
    style: "soft",
    personality: "elegant",
    mode: "light",
  },
  {
    name: "未来科技",
    note: "Futuristic + Glassmorphism",
    palette: "catppuccin",
    flavor: "macchiato",
    style: "glass",
    personality: "futuristic",
    mode: "dark",
  },
  {
    name: "复古游戏",
    note: "Retro + Neo-Brutalism",
    palette: "bilibili",
    style: "neo-brutalism",
    personality: "retro",
    mode: "light",
  },
] as const;

function ThemesPage() {
  const theme = useTheme();

  return (
    <div class="flex flex-col gap-8">
      <header class="flex flex-col gap-3">
        <Badge variant="secondary" class="w-fit">
          four dimensions
        </Badge>
        <h1 class="text-3xl font-semibold tracking-tight">主题系统</h1>
        <p class="max-w-2xl text-muted-foreground">
          调色板提供颜色，视觉风格提供形态，性格提供动效、装饰与语气，明暗模式负责适配。
          四个维度互不依赖，可以任意组合。
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>当前组合</CardTitle>
          <CardDescription>
            <code class="font-mono text-xs">palette={theme.palette().id}</code> ·{" "}
            <code class="font-mono text-xs">style={theme.style().id}</code> ·{" "}
            <code class="font-mono text-xs">personality={theme.personality().id}</code> ·{" "}
            <code class="font-mono text-xs">mode={theme.mode().id}</code>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ThemeSwitcher />
        </CardContent>
      </Card>

      <section class="flex flex-col gap-4">
        <div class="flex flex-col gap-1">
          <h2 class="text-xl font-semibold tracking-tight">组合示例</h2>
          <p class="text-sm text-muted-foreground">
            同一套组件，通过组合产生完全不同的表达。
          </p>
        </div>
        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <For each={combos}>
            {(combo) => (
              <button
                type="button"
                onClick={() => theme.applyCombo(combo)}
                class="pressable-card liftable-card flex flex-col gap-3 rounded-[var(--card-radius)] border-[length:var(--border-width)] border-[color:var(--surface-border)] bg-[var(--card-fill)] p-4 text-left shadow-card hover:bg-accent/40"
              >
                <span class="flex items-center justify-between gap-2">
                  <span class="text-sm font-semibold">{combo.name}</span>
                  <Badge variant="outline">{combo.mode}</Badge>
                </span>
                <span class="text-xs text-muted-foreground">{combo.note}</span>
                <span class="flex gap-1">
                  <For each={PALETTES}>
                    {(palette) => (
                      <Show when={palette.id === combo.palette}>
                        <span
                          class="size-4 rounded-full border border-border"
                          style={{
                            "background-color":
                              palette.preview[
                                theme.mode().id === "light" ? "light" : "dark"
                              ][2],
                          }}
                        />
                      </Show>
                    )}
                  </For>
                  <span class="text-xs text-muted-foreground">
                    {combo.palette} / {combo.style} / {combo.personality}
                  </span>
                </span>
              </button>
            )}
          </For>
        </div>
      </section>

      <section class="grid gap-4 lg:grid-cols-3">
        <For each={PALETTES}>
          {(palette) => (
            <Card>
              <CardHeader>
                <div class="flex items-start justify-between gap-2">
                  <div class="flex flex-col gap-1">
                    <CardTitle>{palette.label}</CardTitle>
                    <CardDescription>{palette.blurb}</CardDescription>
                  </div>
                  <Badge variant="secondary">palette</Badge>
                </div>
              </CardHeader>
              <CardContent class="flex flex-col gap-3">
                <div class="flex items-center gap-2">
                  <span class="text-xs text-muted-foreground">light</span>
                  <span class="flex -space-x-1.5">
                    <For each={palette.preview.light}>
                      {(color) => (
                        <span
                          class="size-5 rounded-full border border-border"
                          style={{ "background-color": color }}
                        />
                      )}
                    </For>
                  </span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-xs text-muted-foreground">dark</span>
                  <span class="flex -space-x-1.5">
                    <For each={palette.preview.dark}>
                      {(color) => (
                        <span
                          class="size-5 rounded-full border border-border"
                          style={{ "background-color": color }}
                        />
                      )}
                    </For>
                  </span>
                </div>
                <Button
                  size="sm"
                  variant={theme.palette().id === palette.id ? "default" : "outline"}
                  onClick={() => theme.setPalette(palette.id)}
                >
                  {theme.palette().id === palette.id ? "使用中" : "使用"}
                </Button>
              </CardContent>
            </Card>
          )}
        </For>
      </section>

      <section class="flex flex-col gap-4">
        <div class="flex flex-col gap-1">
          <h2 class="text-xl font-semibold tracking-tight">Style · 视觉语言</h2>
          <p class="text-sm text-muted-foreground">
            只控制圆角、边框、阴影和表面填充，不碰颜色与动效。
          </p>
        </div>
        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <For each={STYLES}>
            {(style) => (
              <button
                type="button"
                onClick={() => theme.setStyle(style.id)}
                class={cn(
                  "flex flex-col gap-3 rounded-[var(--card-radius)] border-[length:var(--border-width)] p-4 text-left",
                  "transition-[background-color,transform] duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
                  theme.style().id === style.id
                    ? "border-ring bg-accent text-accent-foreground"
                    : "border-[color:var(--surface-border)] bg-[var(--card-fill)] hover:bg-accent/50",
                )}
              >
                <span
                  class="block h-16 w-full"
                  style={{
                    "border-radius": style.preview.radius,
                    "border-width": style.preview.borderWidth,
                    "border-color": "var(--foreground)",
                    "box-shadow": style.preview.shadow,
                    "background-color": "var(--card-fill)",
                  }}
                />
                <span class="text-sm font-semibold">{style.label}</span>
                <span class="text-xs leading-snug text-muted-foreground">
                  {style.blurb}
                </span>
              </button>
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-4">
        <div class="flex flex-col gap-1">
          <h2 class="text-xl font-semibold tracking-tight">Personality · 性格</h2>
          <p class="text-sm text-muted-foreground">
            动效、装饰强度、交互反馈和文案语气，但不改变功能与可访问性。
          </p>
        </div>
        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <For each={PERSONALITIES}>
            {(personality) => (
              <button
                type="button"
                onClick={() => theme.setPersonality(personality.id)}
                class={cn(
                  "flex flex-col gap-2 rounded-[var(--card-radius)] border-[length:var(--border-width)] p-4 text-left",
                  "shadow-card pressable-card liftable-card",
                  theme.personality().id === personality.id
                    ? "border-ring bg-accent text-accent-foreground"
                    : "border-[color:var(--surface-border)] bg-[var(--card-fill)] hover:bg-accent/50",
                )}
              >
                <span class="flex items-center justify-between gap-2">
                  <span class="text-sm font-semibold">{personality.label}</span>
                  <span class="text-xs text-muted-foreground">
                    {personality.tone.action}
                  </span>
                </span>
                <span class="text-xs italic text-muted-foreground">
                  “{personality.tone.tagline}”
                </span>
                <span class="text-xs leading-snug text-muted-foreground">
                  {personality.motion}
                </span>
              </button>
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-4">
        <div class="flex flex-col gap-1">
          <h2 class="text-xl font-semibold tracking-tight">Mode · 明暗</h2>
          <p class="text-sm text-muted-foreground">
            system 使用 <code class="font-mono text-xs">color-scheme</code> 与{" "}
            <code class="font-mono text-xs">light-dark()</code>，首屏即可正确。
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <For each={MODES}>
            {(mode) => (
              <Button
                size="sm"
                variant={theme.mode().id === mode.id ? "default" : "outline"}
                onClick={() => theme.setMode(mode.id)}
              >
                {mode.label}
              </Button>
            )}
          </For>
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>实时预览</CardTitle>
          <CardDescription>
            组件只读取语义 token，因此四个维度可以独立替换。
          </CardDescription>
        </CardHeader>
        <CardContent class="flex flex-col gap-5">
          <div class="rounded-[var(--card-radius)] border-[length:var(--border-width)] border-border bg-background p-5">
            <div class="mb-4 flex items-center gap-2">
              <span class="size-3 rounded-full bg-primary" />
              <span class="text-sm font-medium">组件面板</span>
              <Badge variant="secondary" class="ml-auto">
                preview
              </Badge>
            </div>

            <div class="grid gap-3 sm:grid-cols-2">
              <div class="flex flex-col gap-2 rounded-[var(--card-radius)] border-[length:var(--border-width)] border-[color:var(--surface-border)] bg-[var(--card-fill)] p-4 shadow-card">
                <span class="text-xs text-muted-foreground">Card surface</span>
                <span class="text-lg font-semibold">Title and muted text</span>
                <p class="text-sm text-muted-foreground">
                  {theme.personality().tone.tagline}
                </p>
                <div class="flex gap-2 pt-1">
                  <Button size="sm">{theme.personality().tone.action}</Button>
                  <Button size="sm" variant="outline">
                    Cancel
                  </Button>
                </div>
              </div>

              <div class="flex flex-col gap-3 rounded-[var(--card-radius)] border-[length:var(--border-width)] border-border bg-muted/50 p-4">
                <Input placeholder="输入一些文字…" />
                <Progress value={45} aria-label="Preview progress">
                  <ProgressTrack>
                    <ProgressIndicator />
                  </ProgressTrack>
                </Progress>
                <div class="flex flex-wrap gap-2">
                  <Badge>Badge</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="destructive">Error</Badge>
                </div>
              </div>
            </div>
          </div>

          <div class="grid gap-4 md:grid-cols-3">
            <TokenList title="Color" tokens={colorTokens} swatch />
            <TokenList title="Style" tokens={styleTokens} />
            <TokenList title="Personality" tokens={personalityTokens} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function TokenList(props: {
  title: string;
  tokens: readonly string[];
  swatch?: boolean;
}) {
  return (
    <div class="flex flex-col gap-2">
      <span class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {props.title}
      </span>
      <div class="flex flex-col gap-1.5">
        <For each={props.tokens}>
          {(token) => (
            <div class="flex items-center gap-2 rounded-md border border-border px-2 py-1">
              <Show when={props.swatch}>
                <span
                  class="size-4 shrink-0 rounded border border-border"
                  style={{ "background-color": `var(${token})` }}
                />
              </Show>
              <span class="truncate font-mono text-[0.7rem] text-muted-foreground">
                {token}
              </span>
            </div>
          )}
        </For>
      </div>
    </div>
  );
}
