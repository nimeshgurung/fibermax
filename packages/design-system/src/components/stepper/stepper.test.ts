import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { stepDirectionFor, steppedValue, stepperAccessibility, stepperLimits } from '.';

const GOAL = { min: 25, max: 40, step: 1 };

function press(value: number, button: 'increment' | 'decrement', range = GOAL): number {
  const limits = stepperLimits(value, range);
  const enabled = button === 'increment' ? limits.canIncrease : limits.canDecrease;
  return enabled ? steppedValue(value, stepDirectionFor(button), range) : value;
}

describe('stepper', () => {
  it('steps one at a time and turns each button off at its end of the range', () => {
    expect(press(30, 'increment')).toBe(31);
    expect(press(30, 'decrement')).toBe(29);
    expect(press(40, 'increment')).toBe(40);
    expect(press(25, 'decrement')).toBe(25);
    expect(steppedValue(39.5, 1, GOAL)).toBe(40);
    expect(press(0.2, 'increment', { min: 0, max: 1, step: 0.1 })).toBe(0.3);
  });

  it('offers the same steps to VoiceOver and nothing at all when disabled', () => {
    const actions = stepperAccessibility(30, GOAL, 'grams').accessibilityActions;
    expect(actions.map(({ name }) => press(30, name))).toEqual([31, 29]);
    expect(stepperAccessibility(30, GOAL, 'grams', true).accessibilityActions).toEqual([]);
    expect(stepperLimits(30, GOAL, true)).toMatchObject({
      canDecrease: false,
      canIncrease: false,
    });
  });
});

describe('stepper under any presses', () => {
  it('never leaves its range however the buttons are pressed', () => {
    const presses = fc.array(fc.constantFrom('increment' as const, 'decrement' as const), {
      maxLength: 60,
    });
    fc.assert(
      fc.property(fc.integer({ min: 25, max: 40 }), presses, (start, buttons) => {
        const end = buttons.reduce((value, button) => press(value, button), start);
        expect(end >= GOAL.min && end <= GOAL.max && Number.isInteger(end)).toBe(true);
      }),
      { seed: 20261211, numRuns: 500 },
    );
  });
});
