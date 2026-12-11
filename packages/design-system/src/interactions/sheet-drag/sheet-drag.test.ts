import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import {
  resolveSnapIndex,
  rubberBandSheet,
  scrollHoldsSheet,
  sheetDragPhysics,
  sheetLocksScroll,
  sheetReleaseVelocity,
} from '.';

const FULL = 54;
const PEEK = 338;
const TUCK = 694;
const TWO_DETENTS = [FULL, PEEK];
const THREE_DETENTS = [FULL, PEEK, TUCK];

function drag(from: number, translation: number, velocity: number, detents = TWO_DETENTS) {
  const top = detents[0] ?? 0;
  const bottom = detents.at(-1) ?? 0;
  const position = rubberBandSheet(from + translation, top, bottom);
  return {
    position,
    settlesOn: detents[resolveSnapIndex(position, velocity, detents)],
    releaseVelocity: sheetReleaseVelocity(position, velocity, bottom),
  };
}

describe('sheet drag', () => {
  it('follows the finger between detents and settles on the nearest one after a slow release', () => {
    expect(drag(PEEK, -100, -200)).toMatchObject({ position: PEEK - 100, settlesOn: PEEK });
    expect(drag(PEEK, -200, 200)).toMatchObject({ position: PEEK - 200, settlesOn: FULL });
    expect(drag(FULL, 450, 0, THREE_DETENTS).settlesOn).toBe(PEEK);
  });

  it('resists past the top and stretches only a little below the resting detent', () => {
    expect(drag(FULL, -40, 0).position).toBe(FULL - 10);
    const stretched = drag(PEEK, 5000, -1200);
    expect(stretched.position).toBeGreaterThan(PEEK);
    expect(stretched.position).toBeLessThanOrEqual(PEEK + sheetDragPhysics.restStretch);
    expect(stretched.settlesOn).toBe(PEEK);
    expect(stretched.releaseVelocity).toBe(0);
  });

  it('flings one detent in the direction of the flick, never past the ends', () => {
    expect(drag(FULL, 16, 900).settlesOn).toBe(PEEK);
    expect(drag(PEEK, -18, -900).settlesOn).toBe(FULL);
    expect(drag(FULL, 6, 2000, THREE_DETENTS).settlesOn).toBe(PEEK);
    expect(drag(TUCK, -6, -2000, THREE_DETENTS).settlesOn).toBe(PEEK);
    expect(drag(PEEK, 20, 900).settlesOn).toBe(PEEK);
    expect(drag(FULL, -10, -900).settlesOn).toBe(FULL);
    expect(drag(PEEK, -100, -9000).releaseVelocity).toBe(-sheetDragPhysics.maxReleaseVelocity);
  });

  it('hands the gesture to a scrolled list and locks the list until the sheet is fully open', () => {
    expect(scrollHoldsSheet(0)).toBe(false);
    expect(scrollHoldsSheet(24)).toBe(true);
    expect(sheetLocksScroll(FULL, FULL)).toBe(false);
    expect(sheetLocksScroll(PEEK, FULL)).toBe(true);
  });
});

describe('sheet drag under any gesture', () => {
  it('always lands on a real stop and rubber-bands without jumping backwards', () => {
    const stops = fc.uniqueArray(fc.integer({ min: 0, max: 900 }), { minLength: 1, maxLength: 4 });
    const finite = fc.double({ min: -5000, max: 5000, noNaN: true });
    fc.assert(
      fc.property(stops, finite, finite, finite, (points, position, velocity, nudge) => {
        const sorted = [...points].sort((a, b) => a - b);
        const index = resolveSnapIndex(position, velocity, sorted);
        expect(index >= 0 && index < sorted.length).toBe(true);
        const top = sorted[0] ?? 0;
        const bottom = sorted.at(-1) ?? 0;
        const here = rubberBandSheet(position, top, bottom);
        const further = rubberBandSheet(position + Math.abs(nudge), top, bottom);
        expect(Number.isFinite(here)).toBe(true);
        expect(further).toBeGreaterThanOrEqual(here);
      }),
      { seed: 20261211, numRuns: 500 },
    );
  });
});
