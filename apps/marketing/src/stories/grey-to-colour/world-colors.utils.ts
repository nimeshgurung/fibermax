import { defaultPaletteName, hsl, lerp, mix, palettes } from '@fibermax/design-system/tokens';
import type { Levels } from './timeline.constants';

type Tone = readonly [hueOffset: number, saturation: number, lightness: number];

export type WorldColors = {
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  sun: string;
  moon: string;
  cloud: string;
  hillFar: string;
  hillMid: string;
  ground: string;
  groundDeep: string;
  leaf: string;
  leafLight: string;
  trunk: string;
  flowers: readonly string[];
  flowerHeart: string;
  berry: string;
  firefly: string;
  growth: number;
  night: number;
};

const { hue } = palettes[defaultPaletteName];
const greySaturation = 3;

function tone([offset, saturation, lightness]: Tone, amount: number, night = 0): string {
  const vivid = lerp(greySaturation, saturation, Math.min(1.15, amount));
  return hsl(hue + offset, vivid, lightness * lerp(1, 0.3, night));
}

function glowTone([offset, saturation, lightness]: Tone, amount: number, night: number): string {
  const vivid = lerp(greySaturation, saturation, Math.min(1.15, amount));
  return hsl(hue + offset, vivid, lerp(lightness, Math.min(86, lightness + 8), night));
}

function skyTone(
  [day, dusk, dark]: readonly [Tone, Tone, Tone],
  levels: Levels,
  amount: number,
): string {
  const lit = mix(tone(day, amount), tone(dusk, amount), levels.dusk);
  return mix(lit, tone(dark, 1), levels.night);
}

const flowerTones: readonly Tone[] = [
  [180, 86, 68],
  [84, 70, 72],
  [-142, 95, 62],
  [150, 80, 74],
];

export function worldColors(levels: Levels): WorldColors {
  const warm = 1 + 0.18 * levels.dusk;
  const sky = levels.sky * levels.fade * warm;
  const land = levels.land * levels.fade * warm;
  const bloom = levels.bloom * levels.fade * warm;
  const { night } = levels;
  return {
    skyTop: skyTone(
      [
        [16, 70, 70],
        [84, 52, 62],
        [46, 62, 9],
      ],
      levels,
      sky,
    ),
    skyMid: skyTone(
      [
        [8, 62, 83],
        [-176, 82, 74],
        [58, 48, 17],
      ],
      levels,
      sky,
    ),
    skyBottom: skyTone(
      [
        [-2, 52, 92],
        [-150, 94, 76],
        [72, 42, 28],
      ],
      levels,
      sky,
    ),
    sun: mix(tone([-146, 96, 64], sky), tone([-172, 94, 62], sky), levels.dusk),
    moon: hsl(hue - 150, 60, 92),
    cloud: tone([12, 40, 97], sky, night * 0.9),
    hillFar: tone([-30, 32, 74], land, night),
    hillMid: tone([-42, 40, 63], land, night),
    ground: tone([-50, 44, 54], land, night),
    groundDeep: tone([-46, 38, 43], land, night),
    leaf: tone([-56, 46, 38], land, night),
    leafLight: tone([-44, 48, 56], land, night),
    trunk: tone([-160, 34, 40], land, night),
    flowers: flowerTones.map((flower) => glowTone(flower, bloom, night)),
    flowerHeart: glowTone([-146, 96, 60], bloom, night),
    berry: glowTone([76, 62, 50], bloom, night),
    firefly: hsl(hue - 140, 96, 74),
    growth: levels.bloom,
    night,
  };
}

export function maxColour(levels: Levels): number {
  const lit = 0.06 + 0.34 * levels.sky + 0.32 * levels.land + 0.28 * levels.bloom;
  return Math.min(1, lit * lerp(1, levels.fade, 0.8));
}
