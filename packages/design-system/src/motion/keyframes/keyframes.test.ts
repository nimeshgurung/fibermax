import { describe, expect, it } from 'vitest';
import { keyframeValue } from './useKeyframes.hook';

const pop = { offsets: [0, 0.5, 0.75, 1], values: [0.2, 1.22, 0.94, 1] };
const rise = { offsets: [0, 0.7, 1], values: [0, 1.16, 1] };

describe('keyframes', () => {
  it('reads each keyframe and blends between neighbours', () => {
    expect(keyframeValue(0, pop.offsets, pop.values)).toBe(0.2);
    expect(keyframeValue(0.5, pop.offsets, pop.values)).toBe(1.22);
    expect(keyframeValue(0.625, pop.offsets, pop.values)).toBeCloseTo(1.08);
    expect(keyframeValue(1, pop.offsets, pop.values)).toBe(1);
  });

  it('carries the end segments on past either end when an easing overshoots', () => {
    expect(keyframeValue(1.1, rise.offsets, rise.values)).toBeCloseTo(0.9467, 4);
    expect(keyframeValue(-0.07, rise.offsets, rise.values)).toBeCloseTo(-0.116, 4);
  });
});
