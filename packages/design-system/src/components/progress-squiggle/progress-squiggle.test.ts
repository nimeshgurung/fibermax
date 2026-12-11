import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { fillRatio, runDashOffset, squiggleGeometry, squiggleRuns } from '.';

const shape = { stroke: 8, wavelength: 12, depth: 8, height: 20 };

describe('progress squiggle', () => {
  it('fits whole humps inside the width, inset by half the stroke, and draws nothing without room', () => {
    const { path, length } = squiggleGeometry(346, shape);
    expect(path.startsWith('M4 10q')).toBe(true);
    expect(path.split('t').length).toBe(Math.round((346 - 8) / 12));
    expect(length).toBeGreaterThan(346 - 8);
    expect(squiggleGeometry(6, shape)).toEqual({ path: '', length: 0 });
  });

  it('lays each food along the tube in the order it was eaten and reveals it as the fill arrives', () => {
    const entries = [
      { grams: 6, family: 1 },
      { grams: 0, family: 2 },
      { grams: 9, family: null },
      { grams: 20, family: 3 },
      { grams: 5, family: 4 },
    ];
    const runs = squiggleRuns(entries, 30);
    expect(runs.map(({ family, end }) => [family, end])).toEqual([
      [1, 0.2],
      [null, 0.5],
      [3, 1],
    ]);
    expect(runDashOffset(0.1, 0.2, 100)).toBeCloseTo(90);
    expect(runDashOffset(0.5, 0.2, 100)).toBeCloseTo(80);
    expect(runDashOffset(0, 1, 100)).toBe(100);
  });

  it('fills against the goal, hiding a sliver too small to read', () => {
    expect([0.1, 15, 40].map((grams) => fillRatio(grams, 30))).toEqual([0, 0.5, 1]);
    expect(fillRatio(5, 0)).toBe(0);
  });
});

describe('progress squiggle under any amounts', () => {
  it('keeps the fill and every run end between 0 and 1, rising, even past the goal', () => {
    const anyNumber = fc.oneof(
      fc.double({ noDefaultInfinity: true }),
      fc.constantFrom(Number.NaN, -1, 0),
    );
    const entry = fc.record({ grams: anyNumber, family: fc.constant('grain' as const) });
    fc.assert(
      fc.property(
        anyNumber,
        anyNumber,
        fc.array(entry, { maxLength: 12 }),
        (grams, goal, entries) => {
          const ratio = fillRatio(grams, goal);
          expect(ratio >= 0 && ratio <= 1).toBe(true);
          const ends = squiggleRuns(entries as never, goal).map((run) => run.end);
          for (const [index, end] of ends.entries()) {
            expect(end >= 0 && end <= 1).toBe(true);
            expect(end).toBeGreaterThanOrEqual(ends[index - 1] ?? 0);
          }
        },
      ),
      { seed: 20261211, numRuns: 500 },
    );
  });
});
