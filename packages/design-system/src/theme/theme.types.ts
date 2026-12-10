import type { MoodColors, Palette, PaletteName } from '../tokens';

export type ColorScheme = 'light' | 'dark';

export type ColorRoles = MoodColors & {
  background: string;
  backgroundDeep: string;
  surface: string;
  surfaceRaised: string;
  surfaceVariant: string;
  primary: string;
  primaryStrong: string;
  onPrimary: string;
  text: string;
  textMuted: string;
  outline: string;
  scrim: string;
};

export type Theme = {
  palette: Palette;
  scheme: ColorScheme;
  progress: number;
  color: ColorRoles;
};

export type ThemeControls = {
  theme: Theme;
  setPalette: (name: PaletteName) => void;
  setProgress: (progress: number) => void;
};
