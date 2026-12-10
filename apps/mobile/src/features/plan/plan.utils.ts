import type { Tweak } from '@fibermax/api-contract';

const DAYS_PER_WEEK = 7;
const DAYS_TO_HABIT = 5;
const DAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;

export type WeekDay = {
  letter: string;
  index: number;
  isToday: boolean;
  isPast: boolean;
  phase: 'past' | 'today' | 'later';
};

function dayPhase(index: number, todayIndex: number): WeekDay['phase'] {
  if (index === todayIndex) return 'today';
  return index < todayIndex ? 'past' : 'later';
}

export function mondayIndex(date: Date): number {
  return (date.getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK;
}

export function weekDays(today: Date): readonly WeekDay[] {
  const todayIndex = mondayIndex(today);
  return DAY_LETTERS.map((letter, index) => ({
    letter,
    index,
    isToday: index === todayIndex,
    isPast: index < todayIndex,
    phase: dayPhase(index, todayIndex),
  }));
}

export function weekRange(today: Date): string {
  const monday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - mondayIndex(today),
  );
  const sunday = new Date(
    monday.getFullYear(),
    monday.getMonth(),
    monday.getDate() + DAYS_PER_WEEK - 1,
  );
  const month = sunday.toLocaleDateString(undefined, { month: 'long' });
  return `${monday.getDate()} to ${sunday.getDate()} ${month}`;
}

export function sampleDoneDays(tweakIndex: number, today: Date): readonly boolean[] {
  const todayIndex = mondayIndex(today);
  return DAY_LETTERS.map((_, index) => index < todayIndex && (index + tweakIndex) % 3 !== 2);
}

export function habitNote(doneDays: number, daysLeft: number): string {
  if (doneDays >= DAYS_TO_HABIT) return 'Five days. It’s a habit now.';
  const needed = DAYS_TO_HABIT - doneDays;
  if (needed > daysLeft) return 'Every day you do it counts. It carries on next week.';
  return needed === 1
    ? '1 more day this week to make it a habit'
    : `${needed} more days this week to make it a habit`;
}

export type LadderRung =
  | { kind: 'goal'; grams: number; note: string }
  | { kind: 'tweak'; tweak: Tweak; reach: number }
  | { kind: 'you'; grams: number };

export function ladderRungs(baseGrams: number, goalGrams: number, tweaks: readonly Tweak[]) {
  let reach = baseGrams;
  const steps = tweaks.map((tweak) => {
    reach += tweak.grams;
    return { kind: 'tweak' as const, tweak, reach };
  });
  const gap = goalGrams - baseGrams;
  const note =
    gap <= 0
      ? 'Your usual day already gets there.'
      : `${gap} g to go. ${reach >= goalGrams ? 'These tweaks get you there.' : 'One rung at a time.'}`;
  const rungs: LadderRung[] = [
    { kind: 'goal', grams: goalGrams, note },
    ...steps.reverse(),
    { kind: 'you', grams: baseGrams },
  ];
  return rungs;
}
