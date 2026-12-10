import { describe, expect, it } from 'vitest';
import { contrastRatio, moodColors, palettes } from '../tokens';
import type { ColorScheme, PaletteName } from '../tokens';
import { contrastPairs } from './contrast-pairs.data';
import { createTheme } from './create-theme.utils';

const PALETTE_NAMES = Object.keys(palettes) as PaletteName[];
const SCHEMES: readonly ColorScheme[] = ['light', 'dark'];
const PROGRESS_STEPS = [0, 0.5, 1];

const cases = SCHEMES.flatMap((scheme) =>
  PALETTE_NAMES.flatMap((name) => PROGRESS_STEPS.map((progress) => ({ scheme, name, progress }))),
);

function rgb(hex: string): [number, number, number] {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255) as [
    number,
    number,
    number,
  ];
}

function chroma(hex: string): number {
  const channels = rgb(hex);
  return Math.max(...channels) - Math.min(...channels);
}

function hueOf(hex: string): number {
  const [red, green, blue] = rgb(hex);
  const max = Math.max(red, green, blue);
  const spread = max - Math.min(red, green, blue);
  if (spread === 0) return 0;
  const sector =
    max === red
      ? (green - blue) / spread
      : max === green
        ? (blue - red) / spread + 2
        : (red - green) / spread + 4;
  return (sector * 60 + 360) % 360;
}

const hueDistance = (from: number, to: number) => {
  const difference = Math.abs(((from - to) % 360) + 360) % 360;
  return Math.min(difference, 360 - difference);
};

const luminanceOrder = (hex: string) => contrastRatio(hex, '#000000');

describe.each(cases)(
  'WCAG 2.2 AA contrast, $scheme $name at progress $progress',
  ({ scheme, name, progress }) => {
    const { color } = createTheme(name, progress, scheme);
    it.each(contrastPairs)('$foreground on $background meets $minimum:1', (pair) => {
      expect(contrastRatio(color[pair.foreground], color[pair.background])).toBeGreaterThanOrEqual(
        pair.minimum,
      );
    });
  },
);

describe('light scheme', () => {
  it.each(PALETTE_NAMES)('keeps the prototype mood colours for %s', (name) => {
    for (const progress of PROGRESS_STEPS) {
      expect(createTheme(name, progress, 'light').color).toMatchObject(
        moodColors(palettes[name], progress),
      );
    }
  });
});

describe('dark scheme', () => {
  it.each(PALETTE_NAMES)(
    'lifts elevated surfaces above a background that is not black for %s',
    (name) => {
      for (const progress of PROGRESS_STEPS) {
        const { color } = createTheme(name, progress, 'dark');
        expect(luminanceOrder(color.background)).toBeGreaterThan(1.05);
        expect(luminanceOrder(color.surface)).toBeGreaterThan(luminanceOrder(color.background));
        expect(luminanceOrder(color.surfaceRaised)).toBeGreaterThan(luminanceOrder(color.surface));
        expect(luminanceOrder(color.surfaceOverlay)).toBeGreaterThan(
          luminanceOrder(color.surfaceRaised),
        );
      }
    },
  );

  it.each(PALETTE_NAMES)(
    'keeps the hue of %s, desaturated, and still brightens with progress',
    (name) => {
      const palette = palettes[name];
      const emptyDark = createTheme(name, 0, 'dark').color;
      const fullDark = createTheme(name, 1, 'dark').color;
      const fullLight = createTheme(name, 1, 'light').color;
      expect(hueDistance(hueOf(fullDark.primary), palette.hue)).toBeLessThan(12);
      expect(chroma(fullDark.primary)).toBeLessThan(chroma(fullLight.primary));
      expect(chroma(fullDark.primary)).toBeGreaterThan(chroma(emptyDark.primary));
      expect(chroma(fullDark.background)).toBeGreaterThan(chroma(emptyDark.background));
    },
  );
});
