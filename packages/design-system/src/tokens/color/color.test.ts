import { describe, expect, it } from 'vitest';
import {
  contrastMinimum,
  contrastRatio,
  dayDiscColors,
  ensureContrast,
  familyColors,
  palettes,
  readableOn,
} from '.';
import type { ColorScheme, PaletteName } from '.';

const PALETTE_NAMES = Object.keys(palettes) as PaletteName[];
const SCHEMES: readonly ColorScheme[] = ['light', 'dark'];
const LEVELS = [0, 0.25, 0.5, 0.75, 1];

describe('colour', () => {
  it('measures contrast the WCAG way, compositing translucent colours over the background', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
    expect(contrastRatio('#777777', '#FFFFFF')).toBeCloseTo(4.48, 2);
    expect(contrastRatio('#00000000', '#FFFFFF')).toBeCloseTo(1, 5);
  });

  it('repairs a failing colour against every background and picks a readable ink', () => {
    const repaired = ensureContrast('#999999', ['#FFFFFF', '#EEEEEE'], 4.5, '#000000');
    expect(contrastRatio(repaired, '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(repaired, '#EEEEEE')).toBeGreaterThanOrEqual(4.5);
    expect(ensureContrast('#333333', ['#FFFFFF'], 4.5, '#000000')).toBe('#333333');
    expect(readableOn('#1A1A1A', ['#FFFFFF', '#000000'])).toBe('#FFFFFF');
    expect(readableOn('#808080', ['#999999', '#FFFFFF'], 21)).toBe('#FFFFFF');
  });

  it('keeps food chip labels and day numbers readable for every palette, scheme and day', () => {
    const readable = (ink: string, fill: string) =>
      contrastRatio(ink, fill) >= contrastMinimum.bodyText;
    const days = PALETTE_NAMES.flatMap((name) => LEVELS.map((level) => ({ name, level })));
    const chipFailures = days.flatMap(({ name, level }) => {
      const { families, nonPlant } = familyColors(palettes[name], level);
      return [...families, nonPlant]
        .filter((family) => !readable(family.onChip, family.chip))
        .map((family) => `${name} ${family.chip} chip at ${level}`);
    });
    const discFailures = days.flatMap(({ name, level }) =>
      SCHEMES.filter((scheme) => {
        const disc = dayDiscColors(palettes[name], level, scheme);
        return !readable(disc.onFill, disc.fill);
      }).map((scheme) => `${name} ${scheme} day disc at ${level}`),
    );
    expect([...chipFailures, ...discFailures]).toEqual([]);
  });
});
