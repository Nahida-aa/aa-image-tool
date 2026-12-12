/**
 * The theme system has four independent dimensions:
 *
 *   palette      colors            (which hues)
 *   style        visual language   (radius, border width, shadows, fills)
 *   personality  character         (motion, decoration, tone of voice)
 *   mode         appearance        (light / dark / system)
 *
 * `flavor` is a palette-internal option (Catppuccin's dark flavors).
 * Every dimension writes its own `data-*` attribute and its own CSS tokens.
 */

export interface Palette {
  id: string;
  label: string;
  blurb: string;
  /** [background, surface, primary, foreground] for light and dark. */
  preview: { light: PaletteSwatch; dark: PaletteSwatch };
}

export type PaletteSwatch = [string, string, string, string];

export interface Flavor {
  id: string;
  label: string;
  /** Only Catppuccin has flavors today; the UI can key off this. */
  palette: "catppuccin";
  blurb: string;
  preview: PaletteSwatch;
}

export interface DesignStyle {
  id: string;
  label: string;
  blurb: string;
  preview: {
    radius: string;
    borderWidth: string;
    shadow: string;
  };
}

export interface Personality {
  id: string;
  label: string;
  blurb: string;
  /** Tone of voice, for demos and for copy written by the app. */
  tone: {
    tagline: string;
    action: string;
  };
  /** Short description of the motion language. */
  motion: string;
}

export interface Mode {
  id: string;
  label: string;
  blurb: string;
}

export const PALETTES: Palette[] = [
  {
    id: "neutral",
    label: "Neutral",
    blurb: "中性的黑白灰，适合把注意力留给内容。",
    preview: {
      light: ["#ffffff", "#f4f4f5", "#18181b", "#18181b"],
      dark: ["#09090b", "#27272a", "#fafafa", "#fafafa"],
    },
  },
  {
    id: "catppuccin",
    label: "Catppuccin",
    blurb: "柔和粉彩，四个风味；深色模式可单独选择风味。",
    preview: {
      light: ["#eff1f5", "#e6e9ef", "#8839ef", "#4c4f69"],
      dark: ["#1e1e2e", "#313244", "#cba6f7", "#cdd6f4"],
    },
  },
  {
    id: "bilibili",
    label: "Bilibili",
    blurb: "糖果粉与天空蓝，站内的粉蓝配色。",
    preview: {
      light: ["#fff7fa", "#ffffff", "#fb7299", "#2b2733"],
      dark: ["#191b23", "#2c3040", "#ff85a8", "#f2f4fa"],
    },
  },
  {
    id: "bilibili-toy",
    label: "Bilibili Toy",
    blurb: "柠檬黄主色、天蓝与樱粉点缀，配 Neo-Brutalism 像积木玩具。",
    preview: {
      light: ["#fffbeb", "#ffffff", "#ffcc00", "#1f1d17"],
      dark: ["#15161a", "#1f2026", "#ffd633", "#fff6dc"],
    },
  },
];

export const FLAVORS: Flavor[] = [
  {
    id: "mocha",
    label: "Mocha",
    palette: "catppuccin",
    blurb: "默认的深色风味，对比最柔和。",
    preview: ["#1e1e2e", "#313244", "#cba6f7", "#cdd6f4"],
  },
  {
    id: "frappe",
    label: "Frappé",
    palette: "catppuccin",
    blurb: "低对比、偏灰的深色风味。",
    preview: ["#303446", "#414559", "#ca9ee6", "#c6d0f5"],
  },
  {
    id: "macchiato",
    label: "Macchiato",
    palette: "catppuccin",
    blurb: "更深、更冷静的深色风味。",
    preview: ["#24273a", "#363a4f", "#c6a0f6", "#cad3f5"],
  },
];

export const STYLES: DesignStyle[] = [
  {
    id: "minimal",
    label: "Minimal",
    blurb: "细边框、小圆角、克制阴影。",
    preview: {
      radius: "0.5rem",
      borderWidth: "1px",
      shadow: "0 1px 2px rgb(0 0 0 / 0.08)",
    },
  },
  {
    id: "soft",
    label: "Soft UI",
    blurb: "大圆角与柔和投影，界面像一层软垫。",
    preview: {
      radius: "1.25rem",
      borderWidth: "1px",
      shadow: "0 12px 32px -12px rgb(0 0 0 / 0.28)",
    },
  },
  {
    id: "neo-brutalism",
    label: "Neo-Brutalism",
    blurb: "粗边框、硬阴影、直角；非必要不圆角。",
    preview: {
      radius: "0",
      borderWidth: "2px",
      shadow: "3px 3px 0 0 currentColor",
    },
  },
  {
    id: "glass",
    label: "Glassmorphism",
    blurb: "半透明表面与背景模糊，层次轻盈。",
    preview: {
      radius: "1rem",
      borderWidth: "1px",
      shadow: "0 8px 32px -8px rgb(0 0 0 / 0.35)",
    },
  },
];

export const PERSONALITIES: Personality[] = [
  {
    id: "playful",
    label: "Playful",
    blurb: "活泼、有趣、轻松。",
    tone: { tagline: "来点好玩的！", action: "开搞" },
    motion: "弹性缓动，按钮会轻轻跳一下。",
  },
  {
    id: "serious",
    label: "Serious",
    blurb: "严肃、专业、稳重。",
    tone: { tagline: "请按流程操作。", action: "确认" },
    motion: "快速、线性，几乎没有多余反馈。",
  },
  {
    id: "elegant",
    label: "Elegant",
    blurb: "优雅、精致、留白。",
    tone: { tagline: "细节，成就质感。", action: "应用" },
    motion: "缓慢的长缓动，动作收敛。",
  },
  {
    id: "friendly",
    label: "Friendly",
    blurb: "亲切、温暖、易接近。",
    tone: { tagline: "别担心，我陪你。", action: "继续" },
    motion: "轻柔、略带回弹。",
  },
  {
    id: "futuristic",
    label: "Futuristic",
    blurb: "科技感、未来感。",
    tone: { tagline: "系统已就绪。", action: "执行" },
    motion: "快速滑入，悬停有轻微上浮。",
  },
  {
    id: "retro",
    label: "Retro",
    blurb: "复古、怀旧、像素感。",
    tone: { tagline: "回到那个年代。", action: "开始" },
    motion: "短促、近乎无过渡。",
  },
];

export const MODES: Mode[] = [
  { id: "system", label: "System", blurb: "跟随系统明暗。" },
  { id: "light", label: "Light", blurb: "固定浅色。" },
  { id: "dark", label: "Dark", blurb: "固定深色。" },
];

export const DEFAULT_PALETTE = "catppuccin";
export const DEFAULT_FLAVOR = "mocha";
export const DEFAULT_STYLE = "minimal";
export const DEFAULT_PERSONALITY = "friendly";
export const DEFAULT_MODE = "system";

export const findPalette = (id: string) => PALETTES.find((palette) => palette.id === id);

export const findFlavor = (id: string) => FLAVORS.find((flavor) => flavor.id === id);

export const findStyle = (id: string) => STYLES.find((style) => style.id === id);

export const findPersonality = (id: string) =>
  PERSONALITIES.find((personality) => personality.id === id);

export const findMode = (id: string) => MODES.find((mode) => mode.id === id);
