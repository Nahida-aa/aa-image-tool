# AGENTS.md

## 本地相关仓库

见 `CLAUDE.local.md`（仅本机，已被 `.gitignore` 忽略）：

- `/home/aa/repos/studio_ls/tool/`
- `/home/aa/repos/ai_ls/vision-lab/`

## 技术栈

- **Solid 2**（`solid-js@2.x` + `@solidjs/web`，不是 Solid 1）
- **TanStack Router**（`@tanstack/solid-router@2.0.0-rc`，文件路由）
- **ui-sdk**（`@ui-sdk/core` + `@ui-sdk/solid`）提供无样式行为层
- **Tailwind CSS v4** + 语义 CSS 变量做主题
- 包管理器：`bun`；类型检查：`tsc`（TypeScript 7 stable）

## 目录

```
packages/
├─ ui/                  @aa/ui         可复用多主题组件库（主题、token、组件）
└─ apps/
   ├─ web/              @aa/web        图片编辑器（核心业务，端口 9100）
   └─ storybook/        @aa/storybook UI/主题组件故事书（端口 9101）
```

两个 app 都是 TanStack Router 文件路由，共享 `@aa/ui` 与同一套主题约定。

## 命令

```bash
bun install
bun run dev             # 启动图片编辑器 web（端口 9100）
bun run dev:storybook   # 启动 storybook（端口 9101）
bun run typecheck       # 所有包 tsc --noEmit
bun run build           # 构建 web + storybook
```

## ui-sdk 使用约定

- 使用 ui-sdk 前先读安装包内文档：
  `node_modules/@ui-sdk/solid/docs/llms.txt`
  以及 `node_modules/@ui-sdk/solid/docs/core.md`（按标题搜索）。
- 组件从各自入口导入，如 `@ui-sdk/solid/dialog`，不要从根入口导入。
- `@ui-sdk/core/layer.css` 必须在全局样式最上方、`@import "tailwindcss"` 之前导入。
- Vite 需配置 `optimizeDeps.exclude: ["@ui-sdk/core"]`，避免 core 被预先打包成两份。
- ui-sdk 组件自带的 `data-slot` / `data-*` 状态属性用于样式，不要覆盖 `data-slot`。

## 主题约定

主题由四个互相独立的维度组成，每个维度只负责自己的 token：

| 维度        | 属性               | 作用                                                                 |
| ----------- | ------------------ | -------------------------------------------------------------------- |
| Palette     | `data-palette`     | 颜色（Neutral / Catppuccin / Bilibili / Bilibili Toy）               |
| Style       | `data-style`       | 圆角、边框、阴影、表面填充（Minimal / Soft / Neo-Brutalism / Glass） |
| Personality | `data-personality` | 动效、装饰、交互反馈、文案语气                                       |
| Mode        | `data-mode`        | `light` / `dark` / `system`（`color-scheme` + `light-dark()`）       |

- `flavor`（`data-flavor`）是 Catppuccin 的内部选项，只影响深色模式。
- 每个 Palette 的 `schemes` 登记该调色板真实的具名颜色（Catppuccin 每个风味
  一套），`/themes` 的「Palette colors」直接读这份数据。换 token 取色时从里面挑，
  不要临时发明 hex，也不要把别的调色板的颜色混进来。
- 主色覆盖也按名字解析：浅色从 Light / Latte 取、深色从 Dark / 当前 flavor 取，
  某侧没有这个颜色时两侧复用同一个值；前景色取该方案里对比度最高的颜色
  （`readableOn`），调色板内最多只能到 4.5 时退到纯黑/纯白。
- 覆盖只写 `<html>` 的行内 `--primary` / `--primary-foreground`（`light-dark()`），
  不改 `--ring`；持久化在 `localStorage["aa-primary"] = { palette, name }`，
  只在该 palette 匹配时生效，所以换调色板等于回到它自己的主色，换回来自动恢复。
- 新增主题只改 `packages/ui/src/theme/themes.ts`（数据）和
  `packages/ui/src/styles.css`（token 覆盖），组件不出现具体主题判断。
- 组件只用语义 token（颜色 + `--card-radius` / `--control-radius` /
  `--border-width` / `--card-shadow` / `--control-shadow-hover` /
  `--control-shadow-pressed` / `--surface-border` / `--field-shadow` /
  `--field-border` / `--field-focus-border` / `--link` / `--lift-x` /
  `--lift-y` / `--press-x` / `--press-y` / `--motion-*` / `--press-scale` 等）。
- 只有带阴影的变体（default / secondary / outline / destructive）用
  `shadow-control` + `liftable`；ghost / link 无「下层板」，也就没有位移，
  否则文字会莫名其妙地平移。
- 所有浮在页面上的「面」共用 `--surface-border`：卡片、outline 按钮、
  对话框、弹层、提示框。它们平放在同一层背景上，描边自然应该一样；
  `--border` 留给卡片内部的分隔线与色块，避免整页都变成重描边。
- 悬停变色是 token 而不是第二个色值：实心面用 `tint-on-hover`
  （底色混入 `--hover-tint` 的 `--hover-shade`），白面 outline 用
  `face-tint-on-hover`（`--hover-face`），ghost 用 `--hover-ghost`。
  像 Neo-Brutalism 这种「面板抬起 + 缝隙变宽」已经足够表达悬停的风格，
  把 `--hover-tint` / `--hover-face` 设为 0，避免两个信号打架。
- 可编辑面（input / textarea / select trigger）是「凹槽」而不是「板」，三者共用
  `components/field.ts` 的 `fieldStyles`：`--field-shadow` 决定按进去多深
  （Neo-Brutalism 就是 `inset 2px 2px 0 var(--muted)`），`--field-border` /
  `--field-focus-border` 给出静止与聚焦的描边色。聚焦只换那一根描边的颜色，
  不画第二道线，也不画到盒子外面——`outline` / `ring` 都会让控件在聚焦瞬间
  看起来变大，而它其实没有变大。
- 链接分三种，都是正常文字颜色，仅靠下划线与变色区分：
  `link`（常驻下划线，悬停变 `--link`）、`text`（无下划线，悬停加下划线、
  不变色）、`nav`（无下划线，悬停变 `--link`）。
- ui-sdk 的 Button 有一条 `[aria-label]:has(> svg:only-child)` 规则，会把按钮
  压成正方形。只有纯图标按钮才写 `aria-label`；带文字的图标按钮不要写。
- 悬停与按压遵循「面动、底不动」：`.liftable` 让面往左上抬（`--lift-x` /
  `--lift-y`），阴影偏移同步增大（`--control-shadow-hover` /
  `--card-shadow-hover`）；`.pressable` / `.pressable-card` 让面往右下压，
  阴影收窄到 `--control-shadow-pressed` / `--card-shadow-pressed`。
  位移量 = 阴影偏移变化量的相反数，所以「位置 + 偏移」恒定，底板右下角
  在任何一帧都不动。
- 位移用 `top`/`left` 而不是 `translate`：transform 在合成器上跑，阴影在
  主线程绘制，两者可能差一帧，硬边就会抖；布局和绘制在同一帧解析。
- 阴影必须始终是 Tailwind 的 5 层结构（4 个 ring 槽 + 表面阴影）。用 1 层
  值覆盖 5 层值会让 Chrome 把第 N 层和第 N 层交叉淡入淡出，看起来像闪烁。
- Style 决定几何（位移、阴影偏移、`--surface-border`），Palette 提供颜色
  （含 `--link`），Personality 决定时长、缓动与 `--press-scale`；硬阴影风格用
  `--press-scale-style: 0` 关掉缩放。
- 首屏脚本在 `packages/apps/web/index.html`，键名与
  `packages/ui/src/theme/preferences.ts` 保持一致。

## 工程约定

- 类型安全优先，避免 `any` / 无谓的类型断言。
- Solid 中不要解构 props（会丢失响应性），用 `splitProps`。
- 默认自行提交，不主动 push。
