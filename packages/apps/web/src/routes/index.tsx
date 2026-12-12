import {
  ArrowRightIcon,
  Badge,
  Button,
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  cn,
  ImageIcon,
  LayersIcon,
  MODES,
  PALETTES,
  PaletteIcon,
  PERSONALITIES,
  SparklesIcon,
  STYLES,
  useTheme,
} from "@aa/ui";
import { createFileRoute, Link } from "@tanstack/solid-router";
import { For } from "solid-js";

export const Route = createFileRoute("/")({
  component: Overview,
});

const features = [
  {
    icon: SparklesIcon,
    title: "Solid 2",
    description:
      "Ownership-based reactivity, `@solidjs/web` renderer, and JSX that compiles to DOM operations.",
  },
  {
    icon: LayersIcon,
    title: "TanStack Router",
    description:
      "Type-safe, file-based routes with preloading and scroll restoration already wired up.",
  },
  {
    icon: PaletteIcon,
    title: "Multi-theme UI kit",
    description:
      "Palette, style, personality and mode are independent dimensions, combined through semantic tokens.",
  },
];

const dimensionCounts = [
  [String(PALETTES.length), "调色板"],
  [String(STYLES.length), "视觉风格"],
  [String(PERSONALITIES.length), "性格维度"],
  [String(MODES.length), "明暗模式"],
] as const;

function Overview() {
  const theme = useTheme();

  return (
    <div class="flex flex-col gap-10">
      <section class="flex flex-col gap-6">
        <div class="flex flex-col gap-4">
          <Badge variant="accent" class="w-fit gap-1.5 px-2.5 py-1">
            <SparklesIcon class="size-3.5" />
            Solid 2 · TanStack Router · ui-sdk
          </Badge>
          <h1 class="max-w-2xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            图片工具的基础 UI
          </h1>
          <p class="max-w-2xl text-base text-muted-foreground md:text-lg">
            {theme.personality().tone.tagline}{" "}
            一个四维主题组件库：调色板、视觉风格、性格与明暗彼此独立，可以任意组合。
          </p>
        </div>

        <div class="flex flex-wrap gap-3">
          <Link
            to="/components"
            class={cn(buttonVariants({ size: "lg" }), "no-underline gap-2")}
          >
            <LayersIcon />
            浏览组件
            <ArrowRightIcon />
          </Link>
          <Link
            to="/themes"
            class={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "no-underline gap-2",
            )}
          >
            <PaletteIcon />
            切换主题
          </Link>
        </div>
      </section>

      <section class="grid grid-cols-2 gap-3 md:grid-cols-4">
        <For each={dimensionCounts}>
          {([value, label]) => (
            <Card>
              <CardContent class="flex flex-col gap-1 p-5">
                <span class="text-2xl font-semibold tracking-tight">{value}</span>
                <span class="text-xs text-muted-foreground">{label}</span>
              </CardContent>
            </Card>
          )}
        </For>
      </section>

      <section class="grid gap-4 md:grid-cols-3">
        <For each={features}>
          {(feature) => (
            <Card>
              <CardHeader>
                <span class="mb-2 flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <feature.icon class="size-4" />
                </span>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          )}
        </For>
      </section>

      <section class="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>项目结构</CardTitle>
            <CardDescription>
              应用只关心页面；组件、主题和 token 都在可复用的包内。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <pre class="overflow-x-auto rounded-md border border-border bg-muted/60 p-4 font-mono text-xs leading-relaxed text-muted-foreground">
              {`packages/
├─ ui/                 @aa/ui —— 多主题组件库
│  └─ src/theme/       Palette / Style / Personality / Mode 注册表
└─ apps/web/           @aa/web —— TanStack Router 应用
   └─ src/routes/      文件路由`}
            </pre>
          </CardContent>
        </Card>

        <Card class="overflow-hidden">
          <div class="flex items-center gap-2 border-b border-border px-5 py-3">
            <ImageIcon class="size-4 text-muted-foreground" />
            <span class="text-sm font-medium">主题预览</span>
            <Badge variant="secondary" class="ml-auto">
              live
            </Badge>
          </div>
          <CardContent class="flex flex-col gap-4 p-5">
            <div class="flex items-center gap-2">
              <Button size="sm">主要按钮</Button>
              <Button size="sm" variant="secondary">
                次要
              </Button>
              <Button size="sm" variant="outline">
                描边
              </Button>
            </div>
            <div class="flex items-center gap-2">
              <Badge>Default</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="destructive">Error</Badge>
            </div>
            <p class="text-sm text-muted-foreground">
              切换顶部的主题选择器，整页颜色会立即更新。
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
