import { describe, expect, it } from 'vitest';
import { spring, springStepping } from '../../tokens';
import { advanceFrameSpring } from './frame-spring.utils';
import type { FrameSpringPhysics } from './frame-spring.utils';

const FRAME = 1000 / 60;

function run(physics: FrameSpringPhysics, from: number, to: number) {
  const state = { current: from, toValue: to, start: from, velocity: 0 };
  const values: number[] = [];
  for (let frame = 0; frame < 120; frame++) {
    const done = advanceFrameSpring(state, FRAME, physics);
    values.push(state.current);
    if (done) break;
  }
  return values;
}

describe('advanceFrameSpring', () => {
  it('steps once per frame like the prototype sheet and settles without overshoot', () => {
    const values = run({ ...springStepping.sheet, ...spring.sheetOpen }, 804, 0);
    expect(values[0]).toBeCloseTo(750.4, 1);
    expect(Math.min(...values)).toBe(0);
    expect(values.at(-1)).toBe(0);
  });

  it('stops once the value passes the finishing mark', () => {
    const values = run({ ...springStepping.sheet, ...spring.sheetClose, finishPast: 770 }, 0, 844);
    expect(values.at(-1)).toBeGreaterThanOrEqual(770);
    expect(values.at(-2)).toBeLessThan(770);
  });

  it('clamps long frames to the largest step', () => {
    const state = { current: 100, toValue: 0, start: 100, velocity: 0 };
    advanceFrameSpring(state, 1000, { ...springStepping.frame, ...spring.gentle });
    expect(state.velocity).toBeCloseTo(-230 * 100 * 0.034, 5);
  });
});
