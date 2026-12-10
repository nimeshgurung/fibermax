import {
  familyColor,
  hsl,
  fixedColors,
  mix,
  moodColors,
  palettes,
  withAlpha,
} from '@fibermax/design-system/tokens';

export type FoodKind = 'blueberry' | 'raspberry' | 'bean' | 'leaf' | 'oat';

type FoodPaint = { fill: string; shade: string; shine: string };

const foodFamily: Record<FoodKind, readonly [keyof typeof palettes, number]> = {
  blueberry: ['berryViolet', 6],
  raspberry: ['coral', 2],
  bean: ['goldenFerment', 6],
  leaf: ['thirtyPlants', 0],
  oat: ['goldenFerment', 4],
};

export function foodPaint(kind: FoodKind, progress: number): FoodPaint {
  const [paletteName, family] = foodFamily[kind];
  const fill = familyColor(palettes[paletteName], family, progress);
  return {
    fill,
    shade: mix(fill, fixedColors.black, 0.28),
    shine: withAlpha(fixedColors.white, 0.55),
  };
}

export function groundPaint(progress: number) {
  const meadow = moodColors(palettes.thirtyPlants, progress);
  return {
    back: meadow.brand,
    front: mix(meadow.brand, meadow.deep, 0.6),
    deep: mix(meadow.deep, meadow.ink, 0.25),
    rim: meadow.tint,
  };
}

export function nightPaint() {
  const { hue } = palettes.calmBlue;
  return {
    top: hsl(hue + 8, 46, 14),
    bottom: hsl(hue - 4, 38, 30),
    moon: moodColors(palettes.goldenFerment, 0.3).tint,
    star: fixedColors.white,
    cut: fixedColors.black,
  };
}

export function bookPaint(progress: number) {
  const cover = moodColors(palettes.coral, Math.max(progress, 0.55));
  return { cover: cover.brand, spine: cover.deep, page: cover.tint };
}

export const glowPaint = (strength: number) => withAlpha(fixedColors.white, strength);

export const lightInk = fixedColors.white;
