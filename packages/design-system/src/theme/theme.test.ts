import { describe, expect, it } from 'vitest';
import { contrastRatio, palettes } from '../tokens';
import type { ColorScheme, PaletteName } from '../tokens';
import { contrastPairs, createTheme } from '.';

const PALETTE_NAMES = Object.keys(palettes) as PaletteName[];
const SCHEMES: readonly ColorScheme[] = ['light', 'dark'];
const PROGRESS_LEVELS = [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1];

const themes = SCHEMES.flatMap((scheme) =>
  PALETTE_NAMES.flatMap((name) =>
    PROGRESS_LEVELS.map((progress) => ({
      label: `${scheme} ${name} at ${progress}`,
      theme: createTheme(name, progress, scheme),
    })),
  ),
);

const luminance = (hex: string) => contrastRatio(hex, '#000000');

function rgb(hex: string): number[] {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
}

function chroma(hex: string): number {
  const channels = rgb(hex);
  return Math.max(...channels) - Math.min(...channels);
}

function hue(hex: string): number {
  const [red = 0, green = 0, blue = 0] = rgb(hex);
  const max = Math.max(red, green, blue);
  const spread = max - Math.min(red, green, blue);
  if (spread === 0) return 0;
  const sectors = [
    [red, (green - blue) / spread],
    [green, (blue - red) / spread + 2],
    [blue, (red - green) / spread + 4],
  ] as const;
  const sector = sectors.find(([channel]) => channel === max)?.[1] ?? 0;
  return (sector * 60 + 360) % 360;
}

const hueDistance = (from: number, to: number) => {
  const difference = Math.abs(from - to) % 360;
  return Math.min(difference, 360 - difference);
};

describe('theme', () => {
  it('meets every WCAG contrast minimum for each palette, scheme and progress level', () => {
    const failures = themes.flatMap(({ label, theme: { color } }) =>
      contrastPairs
        .filter(
          (pair) => contrastRatio(color[pair.foreground], color[pair.background]) < pair.minimum,
        )
        .map((pair) => `${label}: ${pair.foreground} on ${pair.background}`),
    );
    expect(failures).toEqual([]);
  });

  it('lifts each dark surface above the one beneath it, on a background that is not black', () => {
    const failures = themes
      .filter(({ theme }) => theme.scheme === 'dark')
      .filter(({ theme: { color } }) => {
        const layers = [color.background, color.surface, color.surfaceRaised, color.surfaceOverlay];
        return (
          luminance(color.background) <= 1.05 ||
          layers.some(
            (layer, index) =>
              index > 0 && luminance(layer) <= luminance(layers[index - 1] ?? layer),
          )
        );
      })
      .map(({ label }) => label);
    expect(failures).toEqual([]);
  });

  it('keeps each palette hue in the dark, quieter than light, and still brightening with progress', () => {
    const failures = PALETTE_NAMES.filter((name) => {
      const emptyDark = createTheme(name, 0, 'dark').color;
      const fullDark = createTheme(name, 1, 'dark').color;
      const fullLight = createTheme(name, 1, 'light').color;
      return (
        hueDistance(hue(fullDark.primary), palettes[name].hue) >= 12 ||
        chroma(fullDark.primary) >= chroma(fullLight.primary) ||
        chroma(fullDark.primary) <= chroma(emptyDark.primary) ||
        chroma(fullDark.background) <= chroma(emptyDark.background)
      );
    });
    expect(failures).toEqual([]);
  });
});
