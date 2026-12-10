import { describe, expect, it } from 'vitest';
import { palettes } from '../../tokens';
import {
  furSaturation,
  hueRotation,
  mascotTint,
  multiply,
  toColorMatrix,
} from './mascot-tint.utils';

const apply = (matrix: readonly number[], colour: readonly number[]) =>
  [0, 1, 2].map((row) =>
    colour.reduce((sum, channel, column) => sum + (matrix[row * 3 + column] ?? 0) * channel, 0),
  );

describe('mascot tint matrices', () => {
  it('leaves colour alone at zero rotation', () => {
    const identity = hueRotation(0);
    [1, 0, 0, 0, 1, 0, 0, 0, 1].forEach((value, index) => {
      expect(identity[index]).toBeCloseTo(value, 3);
    });
  });

  it('keeps greys grey whatever the rotation', () => {
    const [r, g, b] = apply(hueRotation(187), [0.5, 0.5, 0.5]);
    expect(r).toBeCloseTo(0.5, 3);
    expect(g).toBeCloseTo(0.5, 3);
    expect(b).toBeCloseTo(0.5, 3);
  });

  it('turns the pink fur teal for Tide Pool', () => {
    const [r = 0, g = 0, b = 0] = apply(hueRotation(187), [0.92, 0.45, 0.45]);
    expect(g).toBeGreaterThan(r);
    expect(b).toBeGreaterThan(r);
  });

  it('multiplies three by three matrices', () => {
    const doubled = [2, 0, 0, 0, 2, 0, 0, 0, 2];
    expect(multiply(doubled, doubled)).toEqual([4, 0, 0, 0, 4, 0, 0, 0, 4]);
  });

  it('expands to a twenty value colour matrix with brightness and an untouched alpha', () => {
    const matrix = toColorMatrix([1, 0, 0, 0, 1, 0, 0, 0, 1], 1.12);
    expect(matrix).toHaveLength(20);
    expect(matrix[0]).toBeCloseTo(1.12);
    expect(matrix.slice(15)).toEqual([0, 0, 0, 1, 0]);
  });

  it('gives a grey layer whose rows all match', () => {
    const { grey } = mascotTint(palettes.tidePool);
    expect(grey.slice(0, 3)).toEqual(grey.slice(5, 8));
    expect(grey.slice(0, 3)).toEqual(grey.slice(10, 13));
  });
});

describe('fur saturation', () => {
  it('starts dull and reaches full colour at the goal', () => {
    expect(furSaturation(0)).toBeCloseTo(0.14);
    expect(furSaturation(1)).toBe(1);
    expect(furSaturation(0.3)).toBeGreaterThan(furSaturation(0.1));
  });
});
