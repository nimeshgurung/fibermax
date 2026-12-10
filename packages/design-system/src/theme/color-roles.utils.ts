import {
  contrastMinimum,
  darkMoodColors,
  ensureContrast,
  fixedColors,
  hsl,
  mix,
  moodColors,
  readableOn,
  statusColors,
  withAlpha,
} from '../tokens';
import type { ColorScheme, MoodColors, Palette, StatusColors } from '../tokens';
import type { ColorRoles } from './theme.types';

type SchemeInputs = {
  mood: MoodColors;
  status: StatusColors;
  surfaceRaised: string;
  surfaceOverlay: string;
  onAccent: string;
  onStrong: string;
  containerBase: string;
  containerStrength: number;
  accentInkShare: number;
  scrim: string;
};

function lightInputs(palette: Palette, progress: number): SchemeInputs {
  const mood = moodColors(palette, progress);
  return {
    mood,
    status: statusColors.light,
    surfaceRaised: fixedColors.white,
    surfaceOverlay: fixedColors.white,
    onAccent: mood.ink,
    onStrong: fixedColors.white,
    containerBase: fixedColors.white,
    containerStrength: 0.16,
    accentInkShare: 0.38,
    scrim: withAlpha(mood.ink, 0.4),
  };
}

function darkInputs(palette: Palette, progress: number): SchemeInputs {
  const mood = darkMoodColors(palette, progress);
  const onAccent = hsl(palette.hue, 30, 9);
  return {
    mood,
    status: statusColors.dark,
    surfaceRaised: mix(mood.tint, mood.ink, 0.06),
    surfaceOverlay: mix(mood.tint, mood.ink, 0.11),
    onAccent,
    onStrong: onAccent,
    containerBase: mood.tint,
    containerStrength: 0.28,
    accentInkShare: 0.3,
    scrim: withAlpha(fixedColors.black, 0.6),
  };
}

function containerPair(input: SchemeInputs, tone: string) {
  const container = mix(input.containerBase, tone, input.containerStrength);
  const onContainer = ensureContrast(
    mix(tone, input.mood.ink, input.accentInkShare),
    [container],
    contrastMinimum.bodyText,
    input.mood.ink,
  );
  return [container, onContainer] as const;
}

function statusRoles(input: SchemeInputs, surfaces: readonly string[]) {
  const toText = (tone: string) =>
    ensureContrast(tone, surfaces, contrastMinimum.bodyText, input.mood.ink);
  const success = toText(input.status.success);
  const warning = toText(input.status.warning);
  const danger = toText(input.status.danger);
  const [successContainer, onSuccessContainer] = containerPair(input, success);
  const [warningContainer, onWarningContainer] = containerPair(input, warning);
  const [dangerContainer, onDangerContainer] = containerPair(input, danger);
  return {
    success,
    onSuccess: readableOn(success, [input.status.onSuccess, input.onAccent]),
    successContainer,
    onSuccessContainer,
    warning,
    onWarning: readableOn(warning, [input.status.onWarning, input.onAccent]),
    warningContainer,
    onWarningContainer,
    danger,
    onDanger: readableOn(danger, [input.status.onDanger, input.onAccent]),
    dangerContainer,
    onDangerContainer,
  };
}

function textRoles(input: SchemeInputs, surfaces: readonly string[]) {
  const { mood } = input;
  const ensure = (color: string, minimum: number) =>
    ensureContrast(color, surfaces, minimum, mood.ink);
  return {
    text: ensure(mood.ink, contrastMinimum.bodyText),
    textMuted: ensure(mood.mute, contrastMinimum.bodyText),
    textAccent: ensure(mix(mood.deep, mood.ink, input.accentInkShare), contrastMinimum.bodyText),
    textDisabled: withAlpha(mood.ink, 0.38),
    outline: withAlpha(mood.ink, 0.12),
    outlineStrong: ensure(mood.mute, contrastMinimum.interface),
    focus: ensure(mood.deep, contrastMinimum.interface),
    scrim: input.scrim,
  };
}

function accentRoles(input: SchemeInputs) {
  const { mood } = input;
  const [primaryContainer, onPrimaryContainer] = containerPair(input, mood.deep);
  return {
    primary: mood.brand,
    onPrimary: readableOn(mood.brand, [input.onAccent, fixedColors.white]),
    primaryStrong: ensureContrast(mood.deep, [input.onStrong], contrastMinimum.bodyText, mood.ink),
    onPrimaryStrong: input.onStrong,
    primaryContainer,
    onPrimaryContainer,
  };
}

export function colorRoles(palette: Palette, progress: number, scheme: ColorScheme): ColorRoles {
  const input = scheme === 'dark' ? darkInputs(palette, progress) : lightInputs(palette, progress);
  const { mood } = input;
  const surfaces = {
    background: mood.page,
    backgroundDeep: mood.pageDeep,
    surface: mood.tint,
    surfaceRaised: input.surfaceRaised,
    surfaceOverlay: input.surfaceOverlay,
    surfaceVariant: mood.soft,
  };
  const textSurfaces = [
    surfaces.background,
    surfaces.surface,
    surfaces.surfaceRaised,
    surfaces.surfaceOverlay,
    surfaces.surfaceVariant,
  ];
  return {
    ...mood,
    ...surfaces,
    ...accentRoles(input),
    ...textRoles(input, textSurfaces),
    ...statusRoles(input, textSurfaces),
  };
}
