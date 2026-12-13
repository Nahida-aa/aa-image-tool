import type { ColorScheme } from "./themes";

const linear = (channel: number) => {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

/** WCAG relative luminance of a `#rrggbb` colour. */
export const luminance = (hex: string): number => {
  const value = Number.parseInt(hex.replace(/^#/, ""), 16);
  if (!Number.isFinite(value)) return 0;
  const red = (value >> 16) & 0xff;
  const green = (value >> 8) & 0xff;
  const blue = value & 0xff;
  return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
};

/** WCAG contrast ratio between two `#rrggbb` colours (1–21). */
export const contrast = (a: string, b: string): number => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

/**
 * The colour in `scheme` that is easiest to read on top of `value`.
 *
 * The candidates are the palette's own colours, so an override keeps the
 * palette's ink rather than pulling a neutral out of nowhere. Pastels can leave
 * the best palette pair below the WCAG AA ratio (4.5); only then do we fall back
 * to plain black or white, because a button nobody can read is worse than one
 * that uses a colour outside the palette.
 */
export const readableOn = (scheme: ColorScheme, value: string): string => {
  let best = value;
  let bestRatio = 0;
  for (const group of scheme.groups) {
    for (const color of group.colors) {
      const ratio = contrast(value, color.value);
      if (ratio > bestRatio) {
        best = color.value;
        bestRatio = ratio;
      }
    }
  }
  if (bestRatio >= 4.5) return best;
  return contrast(value, "#ffffff") >= contrast(value, "#000000") ? "#ffffff" : "#000000";
};
