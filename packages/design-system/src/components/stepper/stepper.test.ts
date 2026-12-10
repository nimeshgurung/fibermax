import { describe, expect, it } from 'vitest';
import {
  stepDirectionFor,
  steppedValue,
  stepperAccessibility,
  stepperLimits,
} from './stepper.utils';

const GOAL = { min: 25, max: 40, step: 1 };

describe('steppedValue', () => {
  it('moves one step either way', () => {
    expect(steppedValue(30, 1, GOAL)).toBe(31);
    expect(steppedValue(30, -1, GOAL)).toBe(29);
  });

  it('stops at the ends of the range', () => {
    expect(steppedValue(40, 1, GOAL)).toBe(40);
    expect(steppedValue(25, -1, GOAL)).toBe(25);
  });

  it('keeps fractional steps free of float drift', () => {
    expect(steppedValue(0.2, 1, { min: 0, max: 1, step: 0.1 })).toBe(0.3);
  });
});

describe('stepperLimits', () => {
  it('disables the end the value has reached', () => {
    expect(stepperLimits(25, GOAL)).toMatchObject({ canDecrease: false, canIncrease: true });
    expect(stepperLimits(40, GOAL)).toMatchObject({ canDecrease: true, canIncrease: false });
    expect(stepperLimits(30, GOAL)).toMatchObject({ canDecrease: true, canIncrease: true });
  });

  it('turns both ends off and dims the value when disabled', () => {
    expect(stepperLimits(30, GOAL, true)).toEqual({
      canDecrease: false,
      canIncrease: false,
      valueColor: 'textDisabled',
    });
  });
});

describe('stepperAccessibility', () => {
  it('describes an adjustable value with its unit', () => {
    const a11y = stepperAccessibility(30, GOAL, 'grams');
    expect(a11y.accessibilityValue).toEqual({ min: 25, max: 40, now: 30, text: '30 grams' });
    expect(a11y.accessibilityActions.map((action) => action.name)).toEqual([
      'increment',
      'decrement',
    ]);
  });

  it('offers no actions when disabled', () => {
    const a11y = stepperAccessibility(30, GOAL, undefined, true);
    expect(a11y.accessibilityActions).toEqual([]);
    expect(a11y.accessibilityState).toEqual({ disabled: true });
    expect(a11y.accessibilityValue.text).toBeUndefined();
  });
});

describe('stepDirectionFor', () => {
  it('maps VoiceOver swipes to a direction', () => {
    expect(stepDirectionFor('increment')).toBe(1);
    expect(stepDirectionFor('decrement')).toBe(-1);
  });
});
