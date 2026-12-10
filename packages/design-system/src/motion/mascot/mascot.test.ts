import { describe, expect, it } from 'vitest';
import { hopArc, hopShadow, mascotScale } from './mascot.utils';

describe('mascot motion maths', () => {
  it('hops on a gravity arc of 1500 px/s squared', () => {
    const joy = hopArc(430);
    expect(joy.peak).toBeCloseTo(61.63, 2);
    expect(joy.riseMs).toBeCloseTo(286.67, 2);
  });

  it('breathes by 1.2% tall and half that narrower', () => {
    const inhale = mascotScale(Math.PI / 2, 0);
    expect(inhale.scaleY).toBeCloseTo(1.012);
    expect(inhale.scaleX).toBeCloseTo(0.994);
  });

  it('keeps volume roughly by trading height for width when squashed', () => {
    const squashed = mascotScale(0, -0.1);
    expect(squashed.scaleY).toBeCloseTo(0.9);
    expect(squashed.scaleX).toBeCloseTo(1.07);
  });

  it('shrinks and fades the floor shadow as Max leaves the ground', () => {
    expect(hopShadow(0)).toEqual({ scale: 1, opacity: 1 });
    expect(hopShadow(55)).toEqual({ scale: 1 - 55 / 160, opacity: 0.5 });
    expect(hopShadow(200).opacity).toBe(0);
  });
});
