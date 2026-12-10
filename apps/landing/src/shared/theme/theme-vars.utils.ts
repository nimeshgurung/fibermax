import { defaultPaletteName, lerp, moodColors, palettes } from '@fibermax/design-system/tokens';

type CssVars = Readonly<Record<string, string>>;

export const sharedVarNames = [
  '--brand',
  '--deep',
  '--tint',
  '--soft',
  '--sky',
  '--page1',
  '--page2',
  '--ink',
  '--mute',
  '--fs',
  '--fur',
  '--furb',
  '--gh',
  '--gm',
] as const;

export function startingVars(): CssVars {
  const palette = palettes[defaultPaletteName];
  const colors = moodColors(palette, 0);
  return {
    '--brand': colors.brand,
    '--deep': colors.deep,
    '--tint': colors.tint,
    '--soft': colors.soft,
    '--sky': colors.sky,
    '--page1': colors.page,
    '--page2': colors.pageDeep,
    '--ink': colors.ink,
    '--mute': colors.mute,
    '--fs': lerp(0.14, 1.04, 0).toFixed(3),
    '--fur': `${palette.mascotHueRotation}deg`,
    '--furb': `${palette.mascotBrightness}`,
    '--gh': `${palette.hue}`,
  };
}

export function applyCssVars(vars: CssVars, element: HTMLElement = document.documentElement) {
  for (const [name, value] of Object.entries(vars)) {
    element.style.setProperty(name, value);
  }
}
