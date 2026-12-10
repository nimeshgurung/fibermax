import { describe, expect, it } from 'vitest';
import {
  fillRatio,
  quadraticLength,
  runDashOffset,
  squiggleGeometry,
  squiggleRuns,
} from './progress-squiggle.utils';

const shape = { stroke: 8, wavelength: 12, depth: 8, height: 20 };

describe('squiggle geometry', () => {
  it('measures a straight quadratic as its chord', () => {
    expect(quadraticLength({ x: 5, y: 0 }, { x: 10, y: 0 })).toBeCloseTo(10, 5);
  });

  it('measures a hump as longer than its chord', () => {
    expect(quadraticLength({ x: 6, y: -8 }, { x: 12, y: 0 })).toBeGreaterThan(12);
  });

  it('fits whole humps inside the width, inset by half the stroke', () => {
    const { path, length } = squiggleGeometry(346, shape);
    expect(path.startsWith('M4 10q')).toBe(true);
    const humps = path.split('t').length;
    expect(humps).toBe(Math.round((346 - 8) / 12));
    expect(length).toBeGreaterThan(346 - 8);
  });

  it('draws nothing when there is no room', () => {
    expect(squiggleGeometry(6, shape)).toEqual({ path: '', length: 0 });
  });
});

describe('squiggle fill', () => {
  it('hides a fill too small to read', () => {
    expect(fillRatio(0.1, 30)).toBe(0);
    expect(fillRatio(15, 30)).toBe(0.5);
    expect(fillRatio(40, 30)).toBe(1);
  });

  it('lays each food along the tube in the order it was eaten, stopping at the goal', () => {
    const runs = squiggleRuns(
      [
        { grams: 6, family: 1 },
        { grams: 0, family: 2 },
        { grams: 9, family: null },
        { grams: 20, family: 3 },
        { grams: 5, family: 4 },
      ],
      30,
    );
    expect(runs.map((run) => run.family)).toEqual([1, null, 3]);
    expect(runs.map((run) => run.end)).toEqual([0.2, 0.5, 1]);
  });

  it('offsets each run dash so it shows only as far as the fill has reached', () => {
    expect(runDashOffset(0.5, 0.2, 100)).toBeCloseTo(80);
    expect(runDashOffset(0.1, 0.2, 100)).toBeCloseTo(90);
    expect(runDashOffset(0, 1, 100)).toBe(100);
  });
});
