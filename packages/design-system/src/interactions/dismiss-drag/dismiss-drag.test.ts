import { describe, expect, it } from 'vitest';
import {
  backdropVisibility,
  closedOffset,
  dismissReleaseVelocity,
  rubberBandDismiss,
  shouldDismiss,
} from './dismiss-drag.utils';

describe('rubberBandDismiss', () => {
  it('follows the finger downwards', () => {
    expect(rubberBandDismiss(120)).toBe(120);
  });

  it('gives a little upwards and never more than the stretch limit', () => {
    expect(rubberBandDismiss(-60)).toBeCloseTo(-18 * (1 - Math.exp(-1)));
    expect(rubberBandDismiss(-5000)).toBeGreaterThanOrEqual(-18);
  });
});

describe('shouldDismiss', () => {
  it('dismisses on a fast downward flick from anywhere', () => {
    expect(shouldDismiss(20, 700)).toBe(true);
  });

  it('dismisses once dragged far enough unless flicked back up', () => {
    expect(shouldDismiss(200, 0)).toBe(true);
    expect(shouldDismiss(200, -400)).toBe(false);
  });

  it('springs back from a short slow drag', () => {
    expect(shouldDismiss(120, 300)).toBe(false);
  });
});

describe('dismissReleaseVelocity', () => {
  it('only carries downward speed into the close, capped', () => {
    expect(dismissReleaseVelocity(true, -500)).toBe(0);
    expect(dismissReleaseVelocity(true, 9000)).toBe(3200);
  });

  it('caps the speed of the spring back', () => {
    expect(dismissReleaseVelocity(false, -9000)).toBe(-2000);
    expect(dismissReleaseVelocity(false, 900)).toBe(900);
  });
});

describe('closedOffset and backdropVisibility', () => {
  it('parks the sheet just past the bottom edge', () => {
    expect(closedOffset(804)).toBe(844);
  });

  it('fades the backdrop with the drag', () => {
    expect(backdropVisibility(0, 800)).toBe(1);
    expect(backdropVisibility(400, 800)).toBe(0.5);
    expect(backdropVisibility(900, 800)).toBe(0);
    expect(backdropVisibility(-18, 800)).toBe(1);
  });
});
