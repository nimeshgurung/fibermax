import type { TallyFood } from '@fibermax/api-contract';
import { useThemeControls } from '@fibermax/design-system';
import { useEffect, useMemo } from 'react';
import { useProfile } from '@/shared/profile';
import { useMealsState } from './meals.store';
import { summariseMeals } from './meals.utils';
import { samplePlates } from './plates.data';

export function useMeals(startingFoods?: readonly TallyFood[]) {
  const { foods, goalGrams } = useProfile();
  const state = useMealsState();
  const usual = startingFoods ?? foods;
  return useMemo(() => {
    const now = new Date();
    return {
      ...summariseMeals(state, usual, now),
      now,
      added: state.added,
      freshId: state.freshId,
      goal: goalGrams,
      nextPlate: samplePlates[state.platesTaken % samplePlates.length] ?? samplePlates[0],
    };
  }, [goalGrams, state, usual]);
}

export type MealsView = ReturnType<typeof useMeals>;

export function useFibreTheme(startingFoods?: readonly TallyFood[]) {
  const { setProgress } = useThemeControls();
  const { todayGrams, goal } = useMeals(startingFoods);
  useEffect(() => {
    setProgress(Math.min(1, todayGrams / Math.max(1, goal)));
  }, [goal, setProgress, todayGrams]);
}
