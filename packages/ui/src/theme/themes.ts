import { readableOn } from "./color";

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
  /**
   * The palette's own named colours, one scheme per light/dark rendering.
   * Catppuccin ships four flavours, so its four schemes are Latte plus the
   * three dark flavours; the others have one light and one dark set.
   *
   * This is reference data: it answers "which colours does this palette
   * actually define?" so a token can be swapped for another colour of the same
   * palette (e.g. Catppuccin's `--primary` from Mauve to Lavender) instead of
   * inventing a hex that no flavour contains.
   */
  schemes: ColorScheme[];
}

export type PaletteSwatch = [string, string, string, string];

export interface PaletteColor {
  /** The palette's name for the colour, not a token name. */
  name: string;
  value: string;
}

export interface PaletteColorGroup {
  name: string;
  colors: PaletteColor[];
}

export interface ColorScheme {
  /** Catppuccin scheme ids match the flavor ids (`latte`, `mocha`, ...). */
  id: string;
  label: string;
  mode: "light" | "dark";
  groups: PaletteColorGroup[];
}

/** A palette colour resolved for both sides of `light-dark()`, plus ink. */
export interface PrimaryColor {
  name: string;
  light: string;
  dark: string;
  lightForeground: string;
  darkForeground: string;
}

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

/* ------------------------------------------------------------------ */
/* Palette colour reference                                            */
/* ------------------------------------------------------------------ */

type ColorEntry = readonly [name: string, value: string];

const group = (name: string, colors: readonly ColorEntry[]): PaletteColorGroup => ({
  name,
  colors: colors.map(([colorName, value]) => ({ name: colorName, value })),
});

/* Catppuccin: every flavour shares the same 26 names, so each one is built
   from the same name lists and only the values differ. */
const CATPPUCCIN_ACCENTS = [
  "Rosewater",
  "Flamingo",
  "Pink",
  "Mauve",
  "Red",
  "Maroon",
  "Peach",
  "Yellow",
  "Green",
  "Teal",
  "Sky",
  "Sapphire",
  "Blue",
  "Lavender",
] as const;

const CATPPUCCIN_TEXT = ["Text", "Subtext 1", "Subtext 0"] as const;
const CATPPUCCIN_OVERLAYS = ["Overlay 2", "Overlay 1", "Overlay 0"] as const;
const CATPPUCCIN_SURFACES = ["Surface 2", "Surface 1", "Surface 0"] as const;
const CATPPUCCIN_BASE = ["Base", "Mantle", "Crust"] as const;

type CatppuccinColorName =
  | (typeof CATPPUCCIN_ACCENTS)[number]
  | (typeof CATPPUCCIN_TEXT)[number]
  | (typeof CATPPUCCIN_OVERLAYS)[number]
  | (typeof CATPPUCCIN_SURFACES)[number]
  | (typeof CATPPUCCIN_BASE)[number];

type CatppuccinPalette = Record<CatppuccinColorName, string>;

const catppuccinGroups = (palette: CatppuccinPalette): PaletteColorGroup[] => [
  group(
    "Accents",
    CATPPUCCIN_ACCENTS.map((name) => [name, palette[name]] as const),
  ),
  group(
    "Text",
    CATPPUCCIN_TEXT.map((name) => [name, palette[name]] as const),
  ),
  group(
    "Overlays",
    CATPPUCCIN_OVERLAYS.map((name) => [name, palette[name]] as const),
  ),
  group(
    "Surfaces",
    CATPPUCCIN_SURFACES.map((name) => [name, palette[name]] as const),
  ),
  group(
    "Base",
    CATPPUCCIN_BASE.map((name) => [name, palette[name]] as const),
  ),
];

const CATPPUCCIN_LATTE: CatppuccinPalette = {
  Rosewater: "#dc8a78",
  Flamingo: "#dd7878",
  Pink: "#ea76cb",
  Mauve: "#8839ef",
  Red: "#d20f39",
  Maroon: "#e64553",
  Peach: "#fe640b",
  Yellow: "#df8e1d",
  Green: "#40a02b",
  Teal: "#179299",
  Sky: "#04a5e5",
  Sapphire: "#209fb5",
  Blue: "#1e66f5",
  Lavender: "#7287fd",
  Text: "#4c4f69",
  "Subtext 1": "#5c5f77",
  "Subtext 0": "#6c6f85",
  "Overlay 2": "#7c7f93",
  "Overlay 1": "#8c8fa1",
  "Overlay 0": "#9ca0b0",
  "Surface 2": "#acb0be",
  "Surface 1": "#bcc0cc",
  "Surface 0": "#ccd0da",
  Base: "#eff1f5",
  Mantle: "#e6e9ef",
  Crust: "#dce0e8",
};

const CATPPUCCIN_FRAPPE: CatppuccinPalette = {
  Rosewater: "#f2d5cf",
  Flamingo: "#eebebe",
  Pink: "#f4b8e4",
  Mauve: "#ca9ee6",
  Red: "#e78284",
  Maroon: "#ea999c",
  Peach: "#ef9f76",
  Yellow: "#e5c890",
  Green: "#a6d189",
  Teal: "#81c8be",
  Sky: "#99d1db",
  Sapphire: "#85c1dc",
  Blue: "#8caaee",
  Lavender: "#babbf1",
  Text: "#c6d0f5",
  "Subtext 1": "#b5bfe2",
  "Subtext 0": "#a5adce",
  "Overlay 2": "#949cbb",
  "Overlay 1": "#838ba7",
  "Overlay 0": "#737994",
  "Surface 2": "#626880",
  "Surface 1": "#51576d",
  "Surface 0": "#414559",
  Base: "#303446",
  Mantle: "#292c3c",
  Crust: "#232634",
};

const CATPPUCCIN_MACCHIATO: CatppuccinPalette = {
  Rosewater: "#f4dbd6",
  Flamingo: "#f0c6c6",
  Pink: "#f5bde6",
  Mauve: "#c6a0f6",
  Red: "#ed8796",
  Maroon: "#ee99a0",
  Peach: "#f5a97f",
  Yellow: "#eed49f",
  Green: "#a6da95",
  Teal: "#8bd5ca",
  Sky: "#91d7e3",
  Sapphire: "#7dc4e4",
  Blue: "#8aadf4",
  Lavender: "#b7bdf8",
  Text: "#cad3f5",
  "Subtext 1": "#b8c0e0",
  "Subtext 0": "#a5adcb",
  "Overlay 2": "#939ab7",
  "Overlay 1": "#8087a2",
  "Overlay 0": "#6e738d",
  "Surface 2": "#5b6078",
  "Surface 1": "#494d64",
  "Surface 0": "#363a4f",
  Base: "#24273a",
  Mantle: "#1e2030",
  Crust: "#181926",
};

const CATPPUCCIN_MOCHA: CatppuccinPalette = {
  Rosewater: "#f5e0dc",
  Flamingo: "#f2cdcd",
  Pink: "#f5c2e7",
  Mauve: "#cba6f7",
  Red: "#f38ba8",
  Maroon: "#eba0ac",
  Peach: "#fab387",
  Yellow: "#f9e2af",
  Green: "#a6e3a1",
  Teal: "#94e2d5",
  Sky: "#89dceb",
  Sapphire: "#74c7ec",
  Blue: "#89b4fa",
  Lavender: "#b4befe",
  Text: "#cdd6f4",
  "Subtext 1": "#bac2de",
  "Subtext 0": "#a6adc8",
  "Overlay 2": "#9399b2",
  "Overlay 1": "#7f849c",
  "Overlay 0": "#6c7086",
  "Surface 2": "#585b70",
  "Surface 1": "#45475a",
  "Surface 0": "#313244",
  Base: "#1e1e2e",
  Mantle: "#181825",
  Crust: "#11111b",
};

export const PALETTES: Palette[] = [
  {
    id: "neutral",
    label: "Neutral",
    blurb: "中性的黑白灰，适合把注意力留给内容。",
    preview: {
      light: ["#ffffff", "#f4f4f5", "#18181b", "#18181b"],
      dark: ["#09090b", "#27272a", "#fafafa", "#fafafa"],
    },
    schemes: [
      {
        id: "light",
        label: "Light",
        mode: "light",
        groups: [
          group("Neutrals", [
            ["White", "#ffffff"],
            ["Zinc 50", "#fafafa"],
            ["Zinc 100", "#f4f4f5"],
            ["Zinc 200", "#e4e4e7"],
            ["Zinc 300", "#d4d4d8"],
            ["Zinc 400", "#a1a1aa"],
            ["Zinc 500", "#71717a"],
            ["Zinc 600", "#52525b"],
            ["Zinc 700", "#3f3f46"],
            ["Zinc 800", "#27272a"],
            ["Zinc 900", "#18181b"],
            ["Zinc 950", "#09090b"],
          ]),
          group("Accents", [
            ["Red 600", "#dc2626"],
            ["Green 600", "#16a34a"],
            ["Amber 600", "#d97706"],
          ]),
        ],
      },
      {
        id: "dark",
        label: "Dark",
        mode: "dark",
        groups: [
          group("Neutrals", [
            ["White", "#ffffff"],
            ["Zinc 50", "#fafafa"],
            ["Zinc 100", "#f4f4f5"],
            ["Zinc 200", "#e4e4e7"],
            ["Zinc 300", "#d4d4d8"],
            ["Zinc 400", "#a1a1aa"],
            ["Zinc 500", "#71717a"],
            ["Zinc 600", "#52525b"],
            ["Zinc 700", "#3f3f46"],
            ["Zinc 800", "#27272a"],
            ["Zinc 900", "#18181b"],
            ["Zinc 950", "#09090b"],
            ["Card", "#111113"],
          ]),
          group("Accents", [
            ["Red 400", "#f87171"],
            ["Green 400", "#4ade80"],
            ["Amber 400", "#fbbf24"],
          ]),
        ],
      },
    ],
  },
  {
    id: "catppuccin",
    label: "Catppuccin",
    blurb: "柔和粉彩，四个风味；深色模式可单独选择风味。",
    preview: {
      light: ["#eff1f5", "#e6e9ef", "#8839ef", "#4c4f69"],
      dark: ["#1e1e2e", "#313244", "#cba6f7", "#cdd6f4"],
    },
    schemes: [
      {
        id: "latte",
        label: "Latte",
        mode: "light",
        groups: catppuccinGroups(CATPPUCCIN_LATTE),
      },
      {
        id: "frappe",
        label: "Frappé",
        mode: "dark",
        groups: catppuccinGroups(CATPPUCCIN_FRAPPE),
      },
      {
        id: "macchiato",
        label: "Macchiato",
        mode: "dark",
        groups: catppuccinGroups(CATPPUCCIN_MACCHIATO),
      },
      {
        id: "mocha",
        label: "Mocha",
        mode: "dark",
        groups: catppuccinGroups(CATPPUCCIN_MOCHA),
      },
    ],
  },
  {
    id: "bilibili",
    label: "Bilibili",
    blurb: "糖果粉与天空蓝，站内的粉蓝配色。",
    preview: {
      light: ["#fff7fa", "#ffffff", "#fb7299", "#2b2733"],
      dark: ["#191b23", "#2c3040", "#ff85a8", "#f2f4fa"],
    },
    schemes: [
      {
        id: "light",
        label: "Light",
        mode: "light",
        groups: [
          group("Brand", [
            ["Bilibili Pink", "#fb7299"],
            ["Bilibili Blue", "#00aeec"],
            ["Sakura", "#ffe0ec"],
            ["Ice", "#e6f7ff"],
          ]),
          group("Surfaces", [
            ["Paper", "#fff7fa"],
            ["White", "#ffffff"],
            ["Blush", "#ffe9f1"],
            ["Border Pink", "#ffd3e3"],
            ["Input Pink", "#ffc4da"],
          ]),
          group("Ink", [
            ["Ink", "#2b2733"],
            ["Ink Soft", "#7f6b77"],
            ["Deep Pink", "#241016"],
            ["Blue Ink", "#0b6f92"],
          ]),
          group("Accents", [
            ["Coral", "#f0485f"],
            ["Mint", "#27b87a"],
            ["Lemon", "#f5a524"],
          ]),
        ],
      },
      {
        id: "dark",
        label: "Dark",
        mode: "dark",
        groups: [
          group("Brand", [
            ["Bilibili Pink", "#ff85a8"],
            ["Bilibili Blue", "#4dd3ff"],
            ["Sky Blue", "#6ed6ff"],
          ]),
          group("Surfaces", [
            ["Night", "#191b23"],
            ["Card", "#22252f"],
            ["Popover", "#262a36"],
            ["Muted", "#2c3040"],
            ["Border", "#343a4d"],
            ["Input", "#3d4459"],
            ["Accent Teal", "#1f3a4d"],
          ]),
          group("Ink", [
            ["Paper", "#f2f4fa"],
            ["Muted Ink", "#a6adc0"],
            ["Deep", "#27060b"],
          ]),
          group("Accents", [
            ["Coral", "#ff6b81"],
            ["Mint", "#43d99a"],
            ["Lemon", "#ffc857"],
          ]),
        ],
      },
    ],
  },
  {
    id: "bilibili-toy",
    label: "Bilibili Toy",
    blurb: "柠檬黄主色、天蓝与樱粉点缀，配 Neo-Brutalism 像积木玩具。",
    preview: {
      light: ["#fffbeb", "#ffffff", "#ffdc40", "#1f1d17"],
      dark: ["#15161a", "#1f2026", "#ffd633", "#fff6dc"],
    },
    schemes: [
      {
        id: "light",
        label: "Light",
        mode: "light",
        groups: [
          group("Brand", [
            ["Lemon", "#ffdc40"],
            ["Sky", "#7fdbff"],
            ["Sakura", "#ffd6e7"],
            ["Bilibili Blue", "#00aeec"],
            ["Bronze", "#b8860b"],
          ]),
          group("Surfaces", [
            ["Cream", "#fffbeb"],
            ["White", "#ffffff"],
            ["Oat", "#f5efd8"],
            ["Border", "#e8dfc4"],
            ["Input", "#d7cbab"],
          ]),
          group("Ink", [
            ["Ink", "#1f1d17"],
            ["Ink Soft", "#6d6450"],
            ["Plum", "#7a1c46"],
            ["Sky Ink", "#06364a"],
          ]),
          group("Accents", [
            ["Tomato", "#ff3b30"],
            ["Mint", "#1fbf75"],
            ["Orange", "#ff8a00"],
          ]),
        ],
      },
      {
        id: "dark",
        label: "Dark",
        mode: "dark",
        groups: [
          group("Brand", [
            ["Lemon", "#ffd633"],
            ["Night Sky", "#2b3a4a"],
            ["Sky", "#bfeaff"],
            ["Plum", "#40203a"],
            ["Sakura", "#ffb3d1"],
            ["Bilibili Blue", "#6fdcff"],
          ]),
          group("Surfaces", [
            ["Night", "#15161a"],
            ["Card", "#1f2026"],
            ["Popover", "#24252c"],
            ["Muted", "#24252c"],
            ["Border", "#34353d"],
            ["Input", "#3d3f49"],
          ]),
          group("Ink", [
            ["Cream", "#fff6dc"],
            ["Ink Soft", "#b9b09a"],
            ["Deep", "#241d00"],
          ]),
          group("Accents", [
            ["Tomato", "#ff6b5e"],
            ["Mint", "#4ee29a"],
            ["Orange", "#ffb340"],
          ]),
        ],
      },
    ],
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

/* ------------------------------------------------------------------ */
/* Primary overrides                                                   */
/* ------------------------------------------------------------------ */

const findColor = (scheme: ColorScheme, name: string): PaletteColor | undefined => {
  for (const group of scheme.groups) {
    const color = group.colors.find((item) => item.name === name);
    if (color) return color;
  }
  return undefined;
};

/** The scheme a palette uses for one side of `light-dark()`. */
export const findScheme = (
  palette: Palette,
  mode: "light" | "dark",
  flavor?: Flavor,
): ColorScheme => {
  if (mode === "dark" && flavor) {
    const flavored = palette.schemes.find((scheme) => scheme.id === flavor.id);
    if (flavored) return flavored;
  }
  return palette.schemes.find((scheme) => scheme.mode === mode) ?? palette.schemes[0];
};

/** Every name the palette defines, in the order the schemes list them. */
export const paletteColorNames = (palette: Palette): string[] => {
  const names: string[] = [];
  const seen = new Set<string>();
  for (const scheme of palette.schemes) {
    for (const group of scheme.groups) {
      for (const color of group.colors) {
        if (seen.has(color.name)) continue;
        seen.add(color.name);
        names.push(color.name);
      }
    }
  }
  return names;
};

/**
 * Resolve one of the palette's colour names into a `light-dark()` pair plus a
 * readable foreground for each side. A name that only exists in one scheme is
 * reused on the other side, so a theme with different light and dark swatches
 * can still override a single token.
 */
export const resolvePrimary = (
  palette: Palette,
  flavor: Flavor,
  name: string,
): PrimaryColor | null => {
  const lightScheme = findScheme(palette, "light", flavor);
  const darkScheme = findScheme(palette, "dark", flavor);
  const light = findColor(lightScheme, name) ?? findColor(darkScheme, name);
  const dark = findColor(darkScheme, name) ?? light;
  if (!light || !dark) return null;
  return {
    name,
    light: light.value,
    dark: dark.value,
    lightForeground: readableOn(lightScheme, light.value),
    darkForeground: readableOn(darkScheme, dark.value),
  };
};
