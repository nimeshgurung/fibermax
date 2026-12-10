import { countWithUnit } from '../../primitives/text/numeral.utils';

type StepRange = {
  min: number;
  max: number;
  step: number;
};

export type StepDirection = 1 | -1;

const decimalsOf = (step: number) => String(step).split('.')[1]?.length ?? 0;

export function steppedValue(value: number, direction: StepDirection, range: StepRange): number {
  const next = Number((value + direction * range.step).toFixed(decimalsOf(range.step)));
  return Math.min(range.max, Math.max(range.min, next));
}

export function stepperLimits(value: number, { min, max }: StepRange, disabled = false) {
  return {
    canDecrease: !disabled && value > min,
    canIncrease: !disabled && value < max,
    valueColor: disabled ? 'textDisabled' : 'textAccent',
  } as const;
}

const ADJUST_ACTIONS = [{ name: 'increment' }, { name: 'decrement' }] as const;

export function stepperAccessibility(
  value: number,
  { min, max }: StepRange,
  spokenUnit: string | undefined,
  disabled = false,
) {
  return {
    accessibilityState: { disabled },
    accessibilityValue: {
      min,
      max,
      now: value,
      text: spokenUnit ? countWithUnit(value, spokenUnit) : undefined,
    },
    accessibilityActions: disabled ? [] : ADJUST_ACTIONS,
  };
}

export function stepDirectionFor(actionName: string): StepDirection {
  return actionName === 'increment' ? 1 : -1;
}
