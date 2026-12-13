import type { JSX } from "@solidjs/web";
import { Preferences, usePreference } from "@ui-sdk/solid/preferences";
import {
  createContext,
  createEffect,
  createMemo,
  createSignal,
  onCleanup,
  useContext,
} from "solid-js";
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
  type PrimaryColor,
  paletteColorNames,
  resolvePrimary,
  STYLES,
} from "./themes";

const PRIMARY_STORAGE_KEY = "aa-primary";

interface PrimaryChoice {
  palette: string;
  name: string;
}

const readPrimaryChoice = (): PrimaryChoice | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PRIMARY_STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<PrimaryChoice>;
    if (typeof value.palette === "string" && typeof value.name === "string") {
      return { palette: value.palette, name: value.name };
    }
  } catch {
    // A malformed entry just means "no override".
  }
  return null;
};

const applyPrimary = (primary: PrimaryColor | null) => {
  if (typeof document === "undefined") return;
  const root = document.documentElement.style;
  if (!primary) {
    root.removeProperty("--primary");
    root.removeProperty("--primary-foreground");
    return;
  }
  root.setProperty("--primary", `light-dark(${primary.light}, ${primary.dark})`);
  root.setProperty(
    "--primary-foreground",
    `light-dark(${primary.lightForeground}, ${primary.darkForeground})`,
  );
};

export function ThemeProvider(props: { children: JSX.Element }) {
  return (
    <Preferences preferences={themePreferences}>
      <ThemeScope>{props.children}</ThemeScope>
    </Preferences>
  );
}

function ThemeScope(props: { children: JSX.Element }) {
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

  const [choice, setChoice] = createSignal<PrimaryChoice | null>(readPrimaryChoice());

  const primary = createMemo(() => {
    const current = choice();
    if (!current || current.palette !== palette().id) return null;
    return resolvePrimary(palette(), flavor(), current.name);
  });

  const primaryChoices = createMemo(() =>
    paletteColorNames(palette())
      .map((name) => resolvePrimary(palette(), flavor(), name))
      .filter((color): color is PrimaryColor => color !== null),
  );

  // A stored override has to be on <html> before the first paint, otherwise the
  // page flashes the palette's own primary and then swaps to the chosen colour.
  applyPrimary(primary());
  createEffect(
    () => primary(),
    (resolved) => applyPrimary(resolved),
  );
  onCleanup(() => applyPrimary(null));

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

  const setPrimary = (name: string | null) => {
    if (!name) {
      setChoice(null);
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(PRIMARY_STORAGE_KEY);
      }
      return;
    }
    if (!resolvePrimary(palette(), flavor(), name)) return;
    const next = { palette: palette().id, name };
    setChoice(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(PRIMARY_STORAGE_KEY, JSON.stringify(next));
    }
  };

  const applyCombo = (combo: ThemeCombo) => {
    if (combo.palette) setPalette(combo.palette);
    if (combo.flavor) setFlavor(combo.flavor);
    if (combo.style) setStyle(combo.style);
    if (combo.personality) setPersonality(combo.personality);
    if (combo.mode) setMode(combo.mode);
  };

  const theme: UseTheme = {
    palette,
    flavor,
    style,
    personality,
    mode,
    primary,
    primaryChoices,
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
    setPrimary,
    applyCombo,
  };

  return <ThemeContext value={theme}>{props.children}</ThemeContext>;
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
  /** The chosen primary colour, or null while the palette defines it. */
  primary: () => PrimaryColor | null;
  /** Every colour of the current palette, ready to be set as the primary. */
  primaryChoices: () => PrimaryColor[];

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
  /** `null` restores the palette's own primary. */
  setPrimary: (name: string | null) => void;
  applyCombo: (combo: ThemeCombo) => void;
}

const ThemeContext = createContext<UseTheme>();

export function useTheme(): UseTheme {
  return useContext(ThemeContext);
}
