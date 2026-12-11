import { createLocalStorage, createPreference } from "@ui-sdk/core";
import {
  DEFAULT_FLAVOR,
  DEFAULT_MODE,
  DEFAULT_PALETTE,
  DEFAULT_PERSONALITY,
  DEFAULT_STYLE,
  FLAVORS,
  MODES,
  PALETTES,
  PERSONALITIES,
  STYLES,
} from "./themes";

function preference<const V extends readonly string[]>(options: {
  id: string;
  attribute: `data-${string}`;
  values: V;
  defaultValue: V[number];
}) {
  return createPreference({
    values: options.values,
    defaultValue: options.defaultValue,
    attribute: options.attribute,
    global: true,
    storage: createLocalStorage(options.id),
  });
}

export const palettePreference = preference({
  id: "aa-palette",
  attribute: "data-palette",
  values: PALETTES.map((palette) => palette.id),
  defaultValue: DEFAULT_PALETTE,
});

export const flavorPreference = preference({
  id: "aa-flavor",
  attribute: "data-flavor",
  values: FLAVORS.map((flavor) => flavor.id),
  defaultValue: DEFAULT_FLAVOR,
});

export const stylePreference = preference({
  id: "aa-style",
  attribute: "data-style",
  values: STYLES.map((style) => style.id),
  defaultValue: DEFAULT_STYLE,
});

export const personalityPreference = preference({
  id: "aa-personality",
  attribute: "data-personality",
  values: PERSONALITIES.map((personality) => personality.id),
  defaultValue: DEFAULT_PERSONALITY,
});

export const modePreference = preference({
  id: "aa-mode",
  attribute: "data-mode",
  values: MODES.map((mode) => mode.id),
  defaultValue: DEFAULT_MODE,
});

export const themePreferences = [
  palettePreference,
  flavorPreference,
  stylePreference,
  personalityPreference,
  modePreference,
] as const;
