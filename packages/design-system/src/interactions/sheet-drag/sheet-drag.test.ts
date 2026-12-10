import { describe, expect, it } from 'vitest';
import { sheetDragPhysics } from './sheet-drag.constants';
import {
  nearestSnapIndex,
  resolveSnapIndex,
  rubberBandSheet,
  scrollHoldsSheet,
  sheetLocksScroll,
  sheetReleaseVelocity,
} from './sheet-drag.utils';

const FULL = 54;
const PEEK = 338;
const TUCK = 694;
const DETENTS = [FULL, PEEK] as const;

describe('rubberBandSheet', () => {
  it('follows the finger between the detents', () => {
    expect(rubberBandSheet(200, FULL, PEEK)).toBe(200);
  });

  it('resists to a quarter of the travel above the top detent', () => {
    expect(rubberBandSheet(FULL - 40, FULL, PEEK)).toBe(FULL - 10);
  });

  it('stretches below the resting detent and never past the stretch limit', () => {
    const stretched = rubberBandSheet(PEEK + 120, FULL, PEEK);
    expect(stretched).toBeCloseTo(PEEK + 36 * (1 - Math.exp(-1)));
    expect(rubberBandSheet(PEEK + 5000, FULL, PEEK)).toBeLessThanOrEqual(
      PEEK + sheetDragPhysics.restStretch,
    );
  });
});

describe('nearestSnapIndex', () => {
  it('picks the closest detent', () => {
    expect(nearestSnapIndex(150, DETENTS)).toBe(0);
    expect(nearestSnapIndex(250, DETENTS)).toBe(1);
    expect(nearestSnapIndex(600, [FULL, PEEK, TUCK])).toBe(2);
  });
});

describe('resolveSnapIndex', () => {
  it('settles on the nearest detent for a slow release', () => {
    expect(resolveSnapIndex(180, 400, DETENTS)).toBe(0);
    expect(resolveSnapIndex(220, -400, DETENTS)).toBe(1);
  });

  it('follows a fling past the threshold whatever the position', () => {
    expect(resolveSnapIndex(70, 900, DETENTS)).toBe(1);
    expect(resolveSnapIndex(320, -900, DETENTS)).toBe(0);
  });

  it('flings to the next detent only, one step at a time', () => {
    const detents = [FULL, PEEK, TUCK];
    expect(resolveSnapIndex(FULL + 6, 2000, detents)).toBe(1);
    expect(resolveSnapIndex(TUCK - 6, -2000, detents)).toBe(1);
  });

  it('stays on the end detent when flung beyond it', () => {
    expect(resolveSnapIndex(PEEK + 20, 900, DETENTS)).toBe(1);
    expect(resolveSnapIndex(FULL - 10, -900, DETENTS)).toBe(0);
  });
});

describe('sheetReleaseVelocity', () => {
  it('clamps the release velocity', () => {
    expect(sheetReleaseVelocity(200, 9000, PEEK)).toBe(2600);
    expect(sheetReleaseVelocity(200, -9000, PEEK)).toBe(-2600);
    expect(sheetReleaseVelocity(200, 300, PEEK)).toBe(300);
  });

  it('drops the velocity when the sheet is stretched below rest', () => {
    expect(sheetReleaseVelocity(PEEK + 10, -1200, PEEK)).toBe(0);
  });
});

describe('scroll hand-over', () => {
  it('lets a scrolled list hold the sheet still', () => {
    expect(scrollHoldsSheet(0)).toBe(false);
    expect(scrollHoldsSheet(0.5)).toBe(false);
    expect(scrollHoldsSheet(24)).toBe(true);
  });

  it('locks the list while the sheet sits below its top detent', () => {
    expect(sheetLocksScroll(FULL, FULL)).toBe(false);
    expect(sheetLocksScroll(FULL + 0.5, FULL)).toBe(false);
    expect(sheetLocksScroll(PEEK, FULL)).toBe(true);
  });
});
