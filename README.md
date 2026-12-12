# aa-image-tool

图片工具的前端基础：一个可复用的四维主题 UI 组件库，以及用它搭起来的
TanStack Router 应用。

## 技术栈

- **Solid 2**（`solid-js@2` + `@solidjs/web`）
- **TanStack Router 2 RC**（文件路由）
- **ui-sdk**（`@ui-sdk/core` + `@ui-sdk/solid`）：无样式行为层，负责焦点、
  键盘、ARIA 与浮层定位
- **Tailwind CSS v4** + 语义 CSS 变量
- **Bun** workspaces，**TypeScript 7**（`tsc`）类型检查

## 目录

```
packages/
├─ ui/                 @aa/ui —— 多主题组件库
│  └─ src/
│     ├─ components/    主题化组件（Button、Card、Dialog…）
│     ├─ theme/         Palette / Style / Personality / Mode 注册表与 Provider
│     └─ styles.css     语义 token 与 Tailwind 主题映射
└─ apps/web/           @aa/web —— 应用
   └─ src/routes/      Overview / Components / Themes
```

## 开发

```bash
bun install
bun run dev         # http://localhost:9100
bun run typecheck
bun run build
```

## 主题模型

四个维度互相独立，可任意组合：

| 维度        | 数据属性           | 控制                            |
| ----------- | ------------------ | ------------------------------- |
| Palette     | `data-palette`     | 颜色                            |
| Style       | `data-style`       | 圆角、边框、阴影、表面          |
| Personality | `data-personality` | 动效、装饰、交互反馈、文案语气  |
| Mode        | `data-mode`        | 明暗（`light-dark()` 跟随系统） |

组件只读取语义 token，因此新增主题只需在
`packages/ui/src/theme/themes.ts` 注册，并在
`packages/ui/src/styles.css` 补充 token 覆盖。

更多约定见 [`AGENTS.md`](./AGENTS.md)。
