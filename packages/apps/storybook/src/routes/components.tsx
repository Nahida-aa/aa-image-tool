import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  Checkbox,
  CheckboxIndicator,
  CopyIcon,
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  ImageIcon,
  Input,
  Kbd,
  Label,
  Link,
  PlusIcon,
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  SearchIcon,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  Spinner,
  Switch,
  SwitchThumb,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TrashIcon,
} from "@aa/ui";
import type { JSX } from "@solidjs/web";
import { createFileRoute } from "@tanstack/solid-router";
import { createSignal, For } from "solid-js";

export const Route = createFileRoute("/components")({
  component: ComponentsPage,
});

const sections = [
  ["buttons", "按钮"],
  ["inputs", "输入"],
  ["selection", "选择"],
  ["feedback", "反馈"],
  ["overlays", "浮层"],
  ["data", "数据展示"],
] as const;

function ComponentsPage() {
  return (
    <div class="flex flex-col gap-8">
      <header class="flex flex-col gap-3">
        <Badge variant="secondary" class="w-fit">
          @aa/ui
        </Badge>
        <h1 class="text-3xl font-semibold tracking-tight">组件画廊</h1>
        <p class="max-w-2xl text-muted-foreground">
          所有组件都建立在 ui-sdk 的无样式行为层上。行为、焦点和 ARIA 由 ui-sdk
          负责，这里只提供主题化的样式。
        </p>
        <div class="flex flex-wrap gap-1.5 pt-1">
          <For each={sections}>
            {([id, label]) => (
              <a
                href={`#${id}`}
                class="no-underline rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {label}
              </a>
            )}
          </For>
        </div>
      </header>

      <Section
        id="buttons"
        title="按钮"
        description="变体、尺寸、图标与状态互不影响，可以任意组合；底部的链接是真正的 <a>，不是 link 变体的按钮。"
      >
        <ButtonDemo />
      </Section>

      <Section
        id="inputs"
        title="输入"
        description="文本输入与多行输入共享同一套凹陷边框、聚焦框和禁用样式。"
      >
        <InputDemo />
      </Section>

      <Section
        id="selection"
        title="选择"
        description="复选框、开关和下拉选择，全部支持键盘与表单。"
      >
        <SelectionDemo />
      </Section>

      <Section id="feedback" title="反馈" description="进度、提示条、骨架屏与加载指示。">
        <FeedbackDemo />
      </Section>

      <Section
        id="overlays"
        title="浮层"
        description="对话框和工具提示由 ui-sdk 处理焦点、Escape 与外部点击。"
      >
        <OverlayDemo />
      </Section>

      <Section id="data" title="数据展示" description="Tabs、徽章、分隔线与快捷键提示。">
        <DataDemo />
      </Section>
    </div>
  );
}

function Section(props: {
  id: string;
  title: string;
  description: string;
  children: JSX.Element;
}) {
  return (
    <section id={props.id} class="flex scroll-mt-24 flex-col gap-4">
      <div class="flex flex-col gap-1">
        <h2 class="text-xl font-semibold tracking-tight">{props.title}</h2>
        <p class="text-sm text-muted-foreground">{props.description}</p>
      </div>
      <Card>
        <CardContent class="flex flex-wrap items-center gap-3 p-6">
          {props.children}
        </CardContent>
      </Card>
    </section>
  );
}

function DemoRow(props: { label: string; hint?: string; children: JSX.Element }) {
  return (
    <div class="flex flex-col gap-2 border-t border-border pt-5 first:border-t-0 first:pt-0 sm:flex-row sm:gap-6">
      <div class="flex w-32 shrink-0 flex-col gap-0.5 pt-1.5">
        <span class="text-xs font-semibold tracking-wide text-foreground">
          {props.label}
        </span>
        <span class="text-xs text-muted-foreground">{props.hint}</span>
      </div>
      <div class="flex flex-wrap items-center gap-3">{props.children}</div>
    </div>
  );
}

function ButtonDemo() {
  return (
    <div class="flex w-full flex-col gap-5">
      <DemoRow label="变体" hint="variant">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link 按钮</Button>
      </DemoRow>

      <DemoRow label="尺寸" hint="size">
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
      </DemoRow>

      {/* Icon-only buttons take `aria-label`; ui-sdk then pins them to a
          square. Labelled buttons with an icon must NOT set aria-label, or the
          same rule squeezes them down to the icon width. */}
      <DemoRow label="图标按钮" hint="size=icon · 任意变体">
        <Button size="icon" aria-label="添加">
          <PlusIcon />
        </Button>
        <Button size="icon" variant="secondary" aria-label="复制">
          <CopyIcon />
        </Button>
        <Button size="icon" variant="outline" aria-label="预览">
          <ImageIcon />
        </Button>
        <Button size="icon" variant="ghost" aria-label="搜索">
          <SearchIcon />
        </Button>
        <Button size="icon" variant="destructive" aria-label="删除">
          <TrashIcon />
        </Button>
        <Button>
          <PlusIcon />
          添加图片
        </Button>
      </DemoRow>

      <DemoRow label="状态" hint="disabled / pending">
        <Button disabled>Disabled</Button>
        <Button onClick={() => new Promise<void>((r) => setTimeout(r, 1200))}>
          点击后 pending
        </Button>
      </DemoRow>

      <DemoRow label="链接" hint="a · 三种语义">
        <span class="flex flex-col gap-1.5 text-sm">
          <span class="flex flex-wrap items-center gap-2">
            <code class="text-xs text-muted-foreground">link</code>
            <Link href="#inputs">正文里的行内链接</Link>
            <span class="text-xs text-muted-foreground">常驻下划线，悬停变蓝</span>
          </span>
          <span class="flex flex-wrap items-center gap-2">
            <code class="text-xs text-muted-foreground">text</code>
            <Link href="#feedback" variant="text">
              更像正文的链接
            </Link>
            <span class="text-xs text-muted-foreground">
              平时无下划线，悬停才出现，颜色不变
            </span>
          </span>
          <span class="flex flex-wrap items-center gap-2">
            <code class="text-xs text-muted-foreground">nav</code>
            <Link href="#data" variant="nav">
              导航式链接
            </Link>
            <span class="text-xs text-muted-foreground">始终无下划线，悬停变蓝</span>
          </span>
        </span>
        <span class="w-full text-xs text-muted-foreground">
          上面那排的「Link 按钮」是 <code>button</code>，这里的三种都是可跳转的
          <code>a</code>。三种都不改字号、字重和颜色，只靠下划线与变色区分。
        </span>
        <p class="w-full max-w-xl text-sm leading-relaxed text-muted-foreground">
          行内嵌入时它们仍然跟着段落排版：例如这段正文里插一个
          <Link href="#data">行内链接</Link>
          ，它会随文字一起换行，而不是撑成一个独立的块。
        </p>
      </DemoRow>
    </div>
  );
}

function InputDemo() {
  return (
    <div class="grid w-full gap-4 md:grid-cols-2">
      <div class="flex flex-col gap-2">
        <Label for="image-name">图片名称</Label>
        <Input id="image-name" placeholder="screenshot-01.png" />
      </div>
      <div class="flex flex-col gap-2">
        <Label for="image-note">备注</Label>
        <Textarea id="image-note" placeholder="描述这张图片的用途…" />
      </div>
    </div>
  );
}

function SelectionDemo() {
  const [checked, setChecked] = createSignal(true);
  const [enabled, setEnabled] = createSignal(true);
  const [mode, setMode] = createSignal<string | null>("fit");

  return (
    <div class="flex w-full flex-col gap-5">
      <div class="flex flex-wrap items-center gap-6">
        <label class="flex items-center gap-2 text-sm">
          <Checkbox
            checked={checked()}
            onCheckedChange={(next) => setChecked(next === true)}
          >
            <CheckboxIndicator />
          </Checkbox>
          启用裁剪
        </label>

        <label class="flex items-center gap-2 text-sm">
          <Switch checked={enabled()} onCheckedChange={(next) => setEnabled(next)}>
            <SwitchThumb />
          </Switch>
          保留元数据
        </label>
      </div>

      <div class="flex max-w-sm flex-col gap-2">
        <Label>缩放模式</Label>
        <Select value={mode()} onValueChange={(next) => setMode(next)}>
          <SelectTrigger aria-label="缩放模式">
            <SelectValue placeholder="选择模式" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="fit">适应窗口</SelectItem>
            <SelectItem value="fill">填充并裁剪</SelectItem>
            <SelectItem value="original">原始尺寸</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

function FeedbackDemo() {
  return (
    <div class="flex w-full flex-col gap-5">
      <Progress value={62}>
        <ProgressLabel>处理进度</ProgressLabel>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
        <ProgressValue />
      </Progress>

      <div class="flex flex-wrap gap-3">
        <Alert variant="info" class="max-w-md">
          <AlertTitle>提示</AlertTitle>
          <AlertDescription>主题切换会立即应用到所有组件。</AlertDescription>
        </Alert>
        <Alert variant="destructive" class="max-w-md">
          <AlertTitle>无法读取图片</AlertTitle>
          <AlertDescription>请确认文件格式为 PNG / JPEG / WebP。</AlertDescription>
        </Alert>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <Skeleton class="h-10 w-40" />
        <Skeleton class="size-10 rounded-full" />
        <span class="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner />
          加载中
        </span>
      </div>
    </div>
  );
}

function OverlayDemo() {
  return (
    <div class="flex flex-wrap items-center gap-3">
      <Dialog>
        <DialogTrigger>打开对话框</DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>重命名图片</DialogTitle>
          <DialogDescription>这个名字会显示在导出文件的属性里。</DialogDescription>
          <div class="flex flex-col gap-2">
            <Label for="rename">名称</Label>
            <Input id="rename" defaultValue="screenshot-01.png" />
          </div>
          <div class="flex justify-end gap-2">
            <DialogClose>取消</DialogClose>
            <Button>保存</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Tooltip>
        <TooltipTrigger>
          <Button variant="outline">悬停查看提示</Button>
        </TooltipTrigger>
        <TooltipContent>由 ui-sdk 处理定位与关闭</TooltipContent>
      </Tooltip>
    </div>
  );
}

function DataDemo() {
  return (
    <div class="flex w-full flex-col gap-5">
      <Tabs defaultValue="preview">
        <TabsList aria-label="视图">
          <TabsTab value="preview">预览</TabsTab>
          <TabsTab value="source">源码</TabsTab>
          <TabsTab value="meta">元数据</TabsTab>
        </TabsList>
        <TabsPanel value="preview">
          <div class="flex h-32 items-center justify-center rounded-md border border-dashed border-border bg-muted/40 text-sm text-muted-foreground">
            预览面板
          </div>
        </TabsPanel>
        <TabsPanel value="source">
          <pre class="rounded-md border border-border bg-muted/40 p-4 font-mono text-xs text-muted-foreground">
            {`<img src="/image.png" alt="" />`}
          </pre>
        </TabsPanel>
        <TabsPanel value="meta">
          <div class="text-sm text-muted-foreground">1920 × 1080 · PNG · 1.2 MB</div>
        </TabsPanel>
      </Tabs>

      <div class="flex flex-wrap items-center gap-2">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="destructive">Error</Badge>
      </div>

      <Separator />

      <p class="text-sm text-muted-foreground">
        保存图片 <Kbd>Ctrl</Kbd> + <Kbd>S</Kbd>
      </p>
    </div>
  );
}
