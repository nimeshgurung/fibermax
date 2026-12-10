import {
  ambientDuration,
  controlHeight,
  darkMoodColors,
  defaultPaletteName,
  duration,
  easing,
  elevation,
  familyColors,
  fixedColors,
  fontFamily,
  hsl,
  lerp,
  moodColors,
  moodFromProgress,
  palettes,
  radius,
  readableOn,
  space,
  stagger,
  typeScale,
  withAlpha,
} from '@fibermax/design-system/tokens';
import type { ColorScheme, ElevationName, MoodColors } from '@fibermax/design-system/tokens';

type CssVars = Readonly<Record<string, string>>;

type Tone = readonly [hueOffset: number, saturation: number, light: number, dark: number];

const palette = palettes[defaultPaletteName];
const GREY_SATURATION = 4;

const worldTones = {
  'sky-top': [12, 70, 78, 12],
  'sky-bottom': [-4, 56, 93, 22],
  sun: [-146, 96, 66, 70],
  'hill-far': [-30, 34, 76, 20],
  'hill-mid': [-42, 42, 64, 16],
  ground: [-50, 46, 54, 13],
  leaf: [-56, 48, 38, 30],
  'flower-1': [180, 86, 68, 62],
  'flower-2': [84, 70, 72, 66],
  'flower-3': [-142, 95, 62, 58],
  'flower-4': [150, 80, 74, 68],
} as const satisfies Record<string, Tone>;

const lightDark = (light: string, dark: string) => `light-dark(${light}, ${dark})`;
const px = (value: number) => `${value}px`;

function worldTone([offset, saturation, light, dark]: Tone, mood: number, scheme: ColorScheme) {
  const vivid = lerp(GREY_SATURATION, saturation, mood);
  return hsl(palette.hue + offset, vivid, scheme === 'dark' ? dark : light);
}

const shadow = (name: ElevationName, color: string) => {
  const { offsetY, blur, opacity } = elevation[name];
  return `0 ${px(offsetY)} ${px(blur)} ${withAlpha(color, opacity)}`;
};

function schemeVars(colors: MoodColors, action: string) {
  return {
    ...colors,
    action,
    'on-action': readableOn(action, [fixedColors.white, colors.ink, fixedColors.black]),
    'shadow-card': shadow('card', colors.deep),
    'shadow-floating': shadow('floating', colors.deep),
  };
}

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export function moodVars(progress: number): CssVars {
  const mood = moodFromProgress(progress);
  const lightColors = moodColors(palette, progress);
  const light = schemeVars(lightColors, lightColors.deep);
  const darkColors = darkMoodColors(palette, progress);
  const dark = schemeVars(darkColors, darkColors.brand);
  const vars: Record<string, string> = {
    '--mood': mood.toFixed(3),
    '--growth': Math.min(1, Math.max(0, (progress - 0.25) / 0.6)).toFixed(3),
    '--max-saturate': lerp(0.12, 1, mood).toFixed(3),
  };
  for (const [name, value] of Object.entries(light)) {
    vars[`--${kebab(name)}`] = lightDark(value, dark[name as keyof typeof dark]);
  }
  for (const [name, tone] of Object.entries(worldTones)) {
    vars[`--${name}`] = lightDark(worldTone(tone, mood, 'light'), worldTone(tone, mood, 'dark'));
  }
  return vars;
}

const weightOf = (family: string) => /_(\d+)/.exec(family)?.[1] ?? 'normal';

function typeVars(): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [role, style] of Object.entries(typeScale)) {
    const name = kebab(role);
    vars[`--type-${name}-size`] = px(style.fontSize);
    vars[`--type-${name}-leading`] = px(style.lineHeight);
    vars[`--type-${name}-tracking`] = px(style.letterSpacing);
    vars[`--type-${name}-weight`] = weightOf(fontFamily[style.weight]);
  }
  return vars;
}

function scaleVars(prefix: string, scale: Readonly<Record<string, number>>, unit = 'px') {
  return Object.fromEntries(
    Object.entries(scale).map(([name, value]) => [`--${prefix}-${kebab(name)}`, `${value}${unit}`]),
  );
}

export function tokenVars(): CssVars {
  const plants = familyColors(palette, 1).families;
  return {
    ...typeVars(),
    ...scaleVars('space', space),
    ...scaleVars('radius', radius),
    ...scaleVars('control', controlHeight),
    ...scaleVars('duration', duration, 'ms'),
    ...scaleVars('ambient', ambientDuration, 'ms'),
    ...scaleVars('stagger', stagger, 'ms'),
    ...Object.fromEntries(
      Object.entries(easing).map(([name, curve]) => [
        `--ease-${name}`,
        `cubic-bezier(${curve.join(', ')})`,
      ]),
    ),
    ...Object.fromEntries(plants.map((family, index) => [`--plant-${index}`, family.chip])),
    '--mascot-hue': `${palette.mascotHueRotation}deg`,
    '--mascot-brightness': `${palette.mascotBrightness}`,
  };
}

export const plantColorCount = palette.families.length;

export function applyCssVars(vars: CssVars, element: HTMLElement = document.documentElement) {
  for (const [name, value] of Object.entries(vars)) {
    element.style.setProperty(name, value);
  }
}
