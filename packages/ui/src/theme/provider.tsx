import type { JSX } from "@solidjs/web";
import { Preferences, usePreference } from "@ui-sdk/solid/preferences";
import {
  flavorPreference,
  modePreference,
  palettePreference,
  personalityPreference,
  stylePreference,
  themePreferences,
} from "./preferences";
import {
  type DesignStyle,
  FLAVORS,
  type Flavor,
  findFlavor,
  findMode,
  findPalette,
  findPersonality,
  findStyle,
  MODES,
  type Mode,
  PALETTES,
  type Palette,
  PERSONALITIES,
  type Personality,
  STYLES,
} from "./themes";

export function ThemeProvider(props: { children: JSX.Element }) {
  return <Preferences preferences={themePreferences}>{props.children}</Preferences>;
}

export interface ThemeCombo {
  palette?: string;
  flavor?: string;
  style?: string;
  personality?: string;
  mode?: string;
}

export interface UseTheme {
  palette: () => Palette;
  flavor: () => Flavor;
  style: () => DesignStyle;
  personality: () => Personality;
  mode: () => Mode;

  palettes: Palette[];
  flavors: Flavor[];
  styles: DesignStyle[];
  personalities: Personality[];
  modes: Mode[];

  setPalette: (id: string) => void;
  setFlavor: (id: string) => void;
  setStyle: (id: string) => void;
  setPersonality: (id: string) => void;
  setMode: (id: string) => void;
  applyCombo: (combo: ThemeCombo) => void;
}

export function useTheme(): UseTheme {
  const paletteState = usePreference(palettePreference);
  const flavorState = usePreference(flavorPreference);
  const styleState = usePreference(stylePreference);
  const personalityState = usePreference(personalityPreference);
  const modeState = usePreference(modePreference);

  const palette = () => findPalette(paletteState().value) ?? PALETTES[0];
  const flavor = () => findFlavor(flavorState().value) ?? FLAVORS[0];
  const style = () => findStyle(styleState().value) ?? STYLES[0];
  const personality = () => findPersonality(personalityState().value) ?? PERSONALITIES[0];
  const mode = () => findMode(modeState().value) ?? MODES[0];

  const setPalette = (id: string) => {
    if (findPalette(id)) palettePreference.set(id);
  };
  const setFlavor = (id: string) => {
    if (findFlavor(id)) flavorPreference.set(id);
  };
  const setStyle = (id: string) => {
    if (findStyle(id)) stylePreference.set(id);
  };
  const setPersonality = (id: string) => {
    if (findPersonality(id)) personalityPreference.set(id);
  };
  const setMode = (id: string) => {
    if (findMode(id)) modePreference.set(id);
  };

  const applyCombo = (combo: ThemeCombo) => {
    if (combo.palette) setPalette(combo.palette);
    if (combo.flavor) setFlavor(combo.flavor);
    if (combo.style) setStyle(combo.style);
    if (combo.personality) setPersonality(combo.personality);
    if (combo.mode) setMode(combo.mode);
  };

  return {
    palette,
    flavor,
    style,
    personality,
    mode,
    palettes: PALETTES,
    flavors: FLAVORS,
    styles: STYLES,
    personalities: PERSONALITIES,
    modes: MODES,
    setPalette,
    setFlavor,
    setStyle,
    setPersonality,
    setMode,
    applyCombo,
  };
}
