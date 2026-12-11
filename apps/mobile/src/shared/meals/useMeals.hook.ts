import { useThemeControls } from '@fibermax/design-system';
import { useEffect, useMemo } from 'react';
import { useProfile } from '@/shared/profile';
import { useMealsState } from './meals.store';
import { summariseMeals } from './meals.utils';
import { samplePlates } from './plates.data';

export function useMeals() {
  const { foods, goalGrams } = useProfile();
  const state = useMealsState();
  return useMemo(() => {
    const now = new Date();
    return {
      ...summariseMeals(state, foods, now),
      now,
      added: state.added,
      freshId: state.freshId,
      goal: goalGrams,
      nextPlate: samplePlates[state.platesTaken % samplePlates.length] ?? samplePlates[0],
    };
  }, [foods, goalGrams, state]);
}

export type MealsView = ReturnType<typeof useMeals>;

export function useFibreTheme() {
  const { setProgress } = useThemeControls();
  const { todayGrams, goal } = useMeals();
  useEffect(() => {
    setProgress(Math.min(1, todayGrams / Math.max(1, goal)));
  }, [goal, setProgress, todayGrams]);
}
