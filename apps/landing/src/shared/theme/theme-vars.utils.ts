import {
  ambientDuration,
  darkMoodColors,
  defaultPaletteName,
  duration,
  easing,
  fixedColors,
  hsl,
  lerp,
  moodColors,
  moodFromProgress,
  palettes,
  withAlpha,
} from '@fibermax/design-system/tokens';

type CssVars = Readonly<Record<string, string>>;

const palette = palettes[defaultPaletteName];
const DEVICE_SHADE = hsl(338.2, 64.7, 16.7);
const CARD_SHADE = hsl(341.5, 56.5, 22.5);
const CHIP_SHADE = hsl(336, 71.4, 13.7);

const lightDark = (light: string, dark: string) => `light-dark(${light}, ${dark})`;
const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export function moodVars(mood: number): CssVars {
  const vivid = moodFromProgress(mood);
  const light = moodColors(palette, mood);
  const dark = darkMoodColors(palette, mood);
  const vars: Record<string, string> = {
    '--gm': vivid.toFixed(3),
    '--fs': lerp(0.14, 1.04, vivid).toFixed(3),
  };
  for (const name of Object.keys(light) as (keyof typeof light)[]) {
    vars[`--${kebab(name)}`] = lightDark(light[name], dark[name]);
  }
  vars['--surface'] = lightDark(fixedColors.white, dark.tint);
  return vars;
}

export function tokenVars(): CssVars {
  return {
    '--gh': `${palette.hue}`,
    '--fur': `${palette.mascotHueRotation}deg`,
    '--furb': `${palette.mascotBrightness}`,
    '--white': fixedColors.white,
    '--island': hsl(264, 33.3, 2.9),
    '--lid': hsl(358.9, 75.4, 72.7),
    '--lid-edge': hsl(350.4, 48.5, 32.7),
    '--shade-device': withAlpha(DEVICE_SHADE, 0.28),
    '--shade-mascot': withAlpha(DEVICE_SHADE, 0.2),
    '--shade-bubble': withAlpha(CARD_SHADE, 0.12),
    '--shade-sheet': withAlpha(CARD_SHADE, 0.1),
    '--shade-chip': withAlpha(CHIP_SHADE, 0.24),
    '--shade-bead': withAlpha(CHIP_SHADE, 0.22),
    '--gloss': withAlpha(fixedColors.white, 0.86),
    '--glow-drift': `${ambientDuration.glow}ms`,
    '--duration-quick': `${duration.quick}ms`,
    '--ease-pop': `cubic-bezier(${easing.pop.join(', ')})`,
  };
}

export function applyCssVars(vars: CssVars, element: HTMLElement = document.documentElement) {
  for (const [name, value] of Object.entries(vars)) {
    element.style.setProperty(name, value);
  }
}
