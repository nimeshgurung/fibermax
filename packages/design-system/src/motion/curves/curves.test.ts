import { describe, expect, it } from 'vitest';
import {
  approachDuration,
  clamp01,
  mix,
  quadraticPoint,
  segmentDurations,
  smoothstep,
} from './curves.utils';

describe('curve maths', () => {
  it('clamps and mixes', () => {
    expect(clamp01(-1)).toBe(0);
    expect(clamp01(2)).toBe(1);
    expect(mix(10, 20, 0.25)).toBe(12.5);
  });

  it('matches the prototype smoothstep', () => {
    expect(smoothstep(0, 0.45, 0)).toBe(0);
    expect(smoothstep(0, 0.45, 0.225)).toBeCloseTo(0.5);
    expect(smoothstep(0, 0.45, 0.9)).toBe(1);
  });

  it('walks a quadratic Bezier from start to end through the control pull', () => {
    const from = { x: 0, y: 100 };
    const control = { x: 50, y: 0 };
    const to = { x: 100, y: 100 };
    expect(quadraticPoint(from, control, to, 0)).toEqual(from);
    expect(quadraticPoint(from, control, to, 1)).toEqual(to);
    expect(quadraticPoint(from, control, to, 0.5)).toEqual({ x: 50, y: 50 });
  });

  it('turns an exponential approach rate into an ease-out-expo duration', () => {
    expect(approachDuration(2.2)).toBe(3151);
    expect(approachDuration(5)).toBe(1386);
    const residual = 2 ** -10;
    expect(Math.exp((-2.2 * approachDuration(2.2)) / 1000)).toBeCloseTo(residual, 5);
  });

  it('splits keyframe offsets into segment durations', () => {
    expect(segmentDurations([0.55, 0.8, 1], 400)).toEqual([220, 100, 80]);
    expect(segmentDurations([0.55, 0.8, 1], 450).reduce((sum, part) => sum + part)).toBe(450);
  });
});
