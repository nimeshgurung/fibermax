import type { Tweak } from '@fibermax/api-contract';
import { useSyncExternalStore } from 'react';
import { plantCatalogue } from '@/shared/plants';
import type { Profile } from '@/shared/profile';
import type { PlanState, PlanTweak } from './plan.types';
import { DAYS_TO_HABIT, doneCount } from './plan.utils';

const NO_DAYS: readonly boolean[] = [false, false, false, false, false, false, false];
const SAMPLE_DONE_DAYS = 2;
const NAME_HINTS: Readonly<Record<string, string>> = {
  flax: 'flaxseed',
  bean: 'beans',
  seed: 'flaxseed',
};

function plantIn(title: string) {
  const words = title.toLowerCase();
  const byName = plantCatalogue.find((plant) => words.includes(plant.name));
  if (byName) return byName;
  const hint = Object.entries(NAME_HINTS).find(([word]) => words.includes(word));
  return plantCatalogue.find((plant) => plant.name === hint?.[1]) ?? null;
}

function fromTweak(tweak: Tweak, state: PlanTweak['state'], since?: number): PlanTweak {
  const plant = plantIn(tweak.title);
  return {
    id: tweak.id,
    title: tweak.title,
    why: tweak.why,
    grams: tweak.grams,
    kind: plant?.kind ?? 0,
    colour: plant?.colour ?? null,
    state,
    days: NO_DAYS,
    since,
  };
}

function sampleWeek(todayIndex: number): PlanTweak {
  return {
    id: 'pear',
    title: 'A pear instead of crisps',
    why: 'Keep the skin on. That is where a lot of the fibre is.',
    grams: 5,
    kind: 3,
    colour: 'green',
    state: 'active',
    days: NO_DAYS.map((_, index) => index < Math.min(todayIndex, SAMPLE_DONE_DAYS)),
  };
}

export function startingPlan(profile: Profile): PlanState {
  return {
    week: 1,
    base: profile.baseGrams,
    goal: profile.goalGrams,
    habits: [],
    tweaks: profile.tweaks.map((tweak) => fromTweak(tweak, 'active')),
  };
}

export function seedPlan(profile: Profile, todayIndex: number): PlanState {
  const habits = profile.tweaks.map((tweak, index) => fromTweak(tweak, 'habit', index + 1));
  return {
    week: habits.length + 1,
    base: profile.baseGrams,
    goal: profile.goalGrams,
    habits,
    tweaks: [sampleWeek(todayIndex)],
  };
}

let current: PlanState | null = null;
let seededFrom: Profile | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function publish(next: PlanState) {
  current = next;
  listeners.forEach((listener) => {
    listener();
  });
}

type TickResult = { ticked: boolean; becameHabit: boolean };

export function toggleToday(id: string, todayIndex: number): TickResult {
  if (!current) return { ticked: false, becameHabit: false };
  const tweak = current.tweaks.find((each) => each.id === id);
  if (tweak?.state !== 'active') return { ticked: false, becameHabit: false };
  const ticked = !tweak.days[todayIndex];
  const days = tweak.days.map((day, index) => (index === todayIndex ? ticked : day));
  const updated = { ...tweak, days };
  publish({ ...current, tweaks: current.tweaks.map((each) => (each.id === id ? updated : each)) });
  return { ticked, becameHabit: ticked && doneCount(updated) >= DAYS_TO_HABIT };
}

export function lockHabit(id: string) {
  if (!current) return;
  const plan = current;
  const tweak = plan.tweaks.find((each) => each.id === id);
  if (!tweak) return;
  const habit = { ...tweak, state: 'habit' as const, since: plan.week };
  publish({
    ...plan,
    habits: [...plan.habits, habit],
    tweaks: plan.tweaks.map((each) => (each.id === id ? habit : each)),
  });
}

function planFor(profile: Profile, todayIndex: number): PlanState {
  const stale =
    !current ||
    seededFrom?.tweaks !== profile.tweaks ||
    seededFrom.goalGrams !== profile.goalGrams ||
    seededFrom.baseGrams !== profile.baseGrams;
  if (stale || !current) {
    seededFrom = profile;
    current = seedPlan(profile, todayIndex);
  }
  return current;
}

export function usePlan(profile: Profile, todayIndex: number): PlanState {
  return useSyncExternalStore(subscribe, () => planFor(profile, todayIndex));
}
