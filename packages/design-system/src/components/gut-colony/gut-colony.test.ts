import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { colonyKinds } from '.';

describe('gut colony', () => {
  it('starts with five plain microbes and adds a crowd for each gram of a plant', () => {
    expect(colonyKinds([])).toEqual([-1, -1, -1, -1, -1]);
    const kinds = colonyKinds([
      { grams: 1, kind: 3 },
      { grams: 2, kind: 7 },
    ]);
    expect(kinds.slice(5)).toEqual([3, 3, 7, 7, 7, 7, 7]);
  });

  it('keeps earlier microbes in place when a meal lands, so new ones join the end', () => {
    const before = colonyKinds([{ grams: 4, kind: 0 }]);
    const after = colonyKinds([
      { grams: 4, kind: 0 },
      { grams: 3, kind: 9 },
    ]);
    expect(after.slice(0, before.length)).toEqual(before);
    expect(after.length).toBeGreaterThan(before.length);
  });

  it('never grows past the room in the gut', () => {
    expect(colonyKinds([{ grams: 100, kind: 2 }])).toHaveLength(76);
  });
});

describe('gut colony under any meals', () => {
  it('never grows past its slots and only holds known kinds', () => {
    const food = fc.record({
      grams: fc.oneof(fc.double(), fc.constantFrom(Number.NaN, -3, 1e9)),
      kind: fc.integer({ min: -1, max: 30 }),
    });
    fc.assert(
      fc.property(fc.array(food, { maxLength: 40 }), (foods) => {
        const kinds = colonyKinds(foods);
        expect(kinds.length).toBeLessThanOrEqual(
          Math.max(5, colonyKinds([{ grams: 1e9, kind: 0 }]).length),
        );
        expect(kinds.every((kind) => foods.some((each) => each.kind === kind) || kind === -1)).toBe(
          true,
        );
      }),
      { seed: 20261211, numRuns: 500 },
    );
  });
});
