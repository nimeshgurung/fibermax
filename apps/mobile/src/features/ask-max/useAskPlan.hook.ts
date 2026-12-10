import type { Tweak } from '@fibermax/api-contract';
import { useMemo } from 'react';
import { useMeals } from '@/shared/meals';
import { updateProfile, useProfile } from '@/shared/profile';
import { swaps } from './ask-max.data';
import type { Swap } from './ask-max.data';
import { markActive, useAskState } from './ask-max.store';
import { weekOf } from './ask-max.utils';
import type { AskPlan } from './ask-max.utils';

const toTweak = (swap: Swap): Tweak => ({
  id: swap.id,
  title: swap.title,
  why: swap.why.length > 90 ? `${swap.why.slice(0, 89)}…` : swap.why,
  grams: swap.grams,
  group: swap.group,
  replaces: null,
});

export function useAskPlan() {
  const profile = useProfile();
  const meals = useMeals();
  const ask = useAskState();
  const plan = useMemo<AskPlan>(() => {
    const active = ask.active.flatMap((id) => swaps.filter((swap) => swap.id === id));
    const usual =
      profile.baseGrams + profile.tweaks.reduce((total, tweak) => total + tweak.grams, 0);
    return {
      taken: new Set([...profile.tweaks.map((tweak) => tweak.id), ...ask.active, ...ask.declined]),
      active,
      days: ask.days,
      pace: profile.pace,
      goalMet: usual >= profile.goalGrams,
    };
  }, [ask, profile]);
  const week = useMemo(
    () => weekOf(meals.weekPlants.map((food) => food.label)),
    [meals.weekPlants],
  );
  const add = (swap: Swap) => {
    updateProfile({ tweaks: [...profile.tweaks, toTweak(swap)] });
    markActive(swap.id);
  };
  const swapIn = (old: Swap, next: Swap) => {
    updateProfile({
      tweaks: profile.tweaks.map((tweak) => (tweak.id === old.id ? toTweak(next) : tweak)),
    });
    markActive(next.id, old.id);
  };
  return { plan, week, add, swapIn };
}
