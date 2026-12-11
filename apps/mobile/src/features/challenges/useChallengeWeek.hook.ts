import { useMemo } from 'react';
import { useMeals } from '@/shared/meals';
import { useWeekPlants } from '@/shared/plants';
import { buildWeek } from './week.utils';

export function useChallengeWeek() {
  const { allMeals, fibreByDay, todayPlants, todayGrams, goal, now } = useMeals();
  const { week } = useWeekPlants();
  return useMemo(
    () => buildWeek({ now, allMeals, fibreByDay, todayPlants, todayGrams, goal, week }),
    [allMeals, fibreByDay, goal, now, todayGrams, todayPlants, week],
  );
}
