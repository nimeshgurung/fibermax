import { roundGrams, totalGrams } from '@fibermax/api-contract';
import type { Tweak } from '@fibermax/api-contract';
import type { LayoutChangeEvent } from 'react-native';

type Measurable = { getBoundingClientRect: () => { height: number } };

const isMeasurable = (node: unknown): node is Measurable =>
  typeof node === 'object' && node !== null && 'getBoundingClientRect' in node;

export function exactHeight(event: LayoutChangeEvent): number {
  const node: unknown = (event.nativeEvent as { target?: unknown }).target;
  return isMeasurable(node) ? node.getBoundingClientRect().height : event.nativeEvent.layout.height;
}

const GRAMS_PER_TWEAK = 5;

export const goalRange = { min: 25, max: 40, usual: 30 } as const;

const jumpHabitGrams: readonly number[] = [5, 4, 3, 5, 4, 9, 8];

type PaceHint = { lead: string; bold: string; tail: string };

export function usualDayGrams(baseGrams: number, tweaks: readonly Tweak[]): number {
  return roundGrams(baseGrams + totalGrams(tweaks));
}

export function paceHint(usualGrams: number, goalGrams: number, pace: number): PaceHint {
  const gap = goalGrams - usualGrams;
  if (gap <= 0) {
    return {
      lead: `Your usual day already reaches ${goalGrams} g. New tweaks are for variety now.`,
      bold: '',
      tail: '',
    };
  }
  const weeks = Math.max(1, Math.ceil(gap / (pace * GRAMS_PER_TWEAK)));
  return {
    lead: `Your usual day is about ${usualGrams} g. At this pace, roughly `,
    bold: `${weeks} week${weeks > 1 ? 's' : ''}`,
    tail: ` to ${goalGrams} g, if each tweak sticks.`,
  };
}

export function jumpedBase(usualGrams: number, goalGrams: number): number {
  let reached = usualGrams;
  for (const grams of jumpHabitGrams) {
    if (reached >= goalGrams) break;
    reached += grams;
  }
  return reached;
}
