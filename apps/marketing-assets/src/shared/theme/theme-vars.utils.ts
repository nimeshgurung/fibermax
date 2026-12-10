import {
  defaultPaletteName,
  fixedColors,
  moodColors,
  palettes,
  radius,
  withAlpha,
} from '@fibermax/design-system/tokens';

type CssVars = Readonly<Record<string, string>>;

const palette = palettes[defaultPaletteName];
const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export function themeVars(): CssVars {
  const colors = moodColors(palette, 1);
  const vars: Record<string, string> = {
    '--white': fixedColors.white,
    '--fur': `${palette.mascotHueRotation}deg`,
    '--furb': `${palette.mascotBrightness}`,
    '--shade': withAlpha(colors.ink, 0.12),
    '--line': withAlpha(colors.ink, 0.08),
  };
  for (const name of Object.keys(colors) as (keyof typeof colors)[]) {
    vars[`--${kebab(name)}`] = colors[name];
  }
  for (const name of Object.keys(radius) as (keyof typeof radius)[]) {
    vars[`--radius-${name}`] = `${radius[name]}px`;
  }
  return vars;
}

export function applyCssVars(vars: CssVars, element: HTMLElement = document.documentElement) {
  for (const [name, value] of Object.entries(vars)) {
    element.style.setProperty(name, value);
  }
}
