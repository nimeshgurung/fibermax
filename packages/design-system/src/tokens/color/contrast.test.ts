import { describe, expect, it } from 'vitest';
import { contrastRatio, ensureContrast, readableOn } from './contrast.utils';

describe('contrastRatio', () => {
  it('matches the WCAG reference values', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#FFFFFF', '#FFFFFF')).toBeCloseTo(1, 5);
    expect(contrastRatio('#777777', '#FFFFFF')).toBeCloseTo(4.48, 2);
  });

  it('is symmetric and composites translucent foregrounds over the background', () => {
    expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
    expect(contrastRatio('#00000000', '#FFFFFF')).toBeCloseTo(1, 5);
    expect(contrastRatio('#00000080', '#FFFFFF')).toBeCloseTo(
      contrastRatio('#7F7F7F', '#FFFFFF'),
      1,
    );
  });
});

describe('ensureContrast', () => {
  it('keeps a colour that already passes', () => {
    expect(ensureContrast('#333333', ['#FFFFFF'], 4.5, '#000000')).toBe('#333333');
  });

  it('moves a failing colour toward the target until every background passes', () => {
    const fixed = ensureContrast('#999999', ['#FFFFFF', '#EEEEEE'], 4.5, '#000000');
    expect(contrastRatio(fixed, '#EEEEEE')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(fixed, '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
  });
});

describe('readableOn', () => {
  it('prefers the first candidate that passes', () => {
    expect(readableOn('#1A1A1A', ['#FFFFFF', '#000000'])).toBe('#FFFFFF');
    expect(readableOn('#EEEEEE', ['#FFFFFF', '#000000'])).toBe('#000000');
  });

  it('falls back to the strongest candidate when none passes', () => {
    expect(readableOn('#808080', ['#999999', '#FFFFFF'], 21)).toBe('#FFFFFF');
  });
});
