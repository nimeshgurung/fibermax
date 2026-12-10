import { useSyncExternalStore } from 'react';
import type { ImageSourcePropType } from 'react-native';
import type { Food, LoggedMeal } from './meals.types';
import { dayKey, minuteOfDay, pastWeekMeals } from './meals.utils';

type MealsState = {
  added: readonly LoggedMeal[];
  past: readonly LoggedMeal[];
  freshId: string | null;
  platesTaken: number;
};

let current: MealsState = {
  added: [],
  past: pastWeekMeals(new Date()),
  freshId: null,
  platesTaken: 0,
};
let nextId = 0;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function update(change: Partial<MealsState>) {
  current = { ...current, ...change };
  listeners.forEach((listener) => {
    listener();
  });
}

export function logMeal(foods: readonly Food[], photo?: ImageSourcePropType): LoggedMeal {
  const now = new Date();
  nextId += 1;
  const meal: LoggedMeal = {
    id: `logged-${nextId}`,
    day: dayKey(now),
    minute: minuteOfDay(now),
    foods,
    photo,
  };
  update({
    added: [...current.added, meal],
    freshId: meal.id,
    platesTaken: current.platesTaken + (photo ? 1 : 0),
  });
  return meal;
}

export function resetToday() {
  update({ added: [], freshId: null });
}

export function getMealsState(): MealsState {
  return current;
}

export function useMealsState(): MealsState {
  return useSyncExternalStore(subscribe, getMealsState);
}
