import type {
  ColorScheme,
  FamilyColors,
  MoodColors,
  Palette,
  PaletteName,
  StatusColors,
} from '../tokens';

export type ColorSchemePreference = 'system' | ColorScheme;

type StatusContainerRoles = {
  successContainer: string;
  onSuccessContainer: string;
  warningContainer: string;
  onWarningContainer: string;
  dangerContainer: string;
  onDangerContainer: string;
};

export type ColorRoles = MoodColors &
  StatusColors &
  StatusContainerRoles & {
    background: string;
    backgroundDeep: string;
    surface: string;
    surfaceRaised: string;
    surfaceOverlay: string;
    surfaceVariant: string;
    primary: string;
    onPrimary: string;
    primaryStrong: string;
    onPrimaryStrong: string;
    primaryContainer: string;
    onPrimaryContainer: string;
    text: string;
    textMuted: string;
    textAccent: string;
    textDisabled: string;
    outline: string;
    outlineStrong: string;
    focus: string;
    scrim: string;
  };

export type ColorRole = keyof ColorRoles;

export type Theme = {
  palette: Palette;
  scheme: ColorScheme;
  progress: number;
  color: ColorRoles;
  family: FamilyColors;
};

export type ThemeControls = {
  theme: Theme;
  schemePreference: ColorSchemePreference;
  setPalette: (name: PaletteName) => void;
  setProgress: (progress: number) => void;
  setSchemePreference: (preference: ColorSchemePreference) => void;
};
