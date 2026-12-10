import { dateKey } from '@fibermax/design-system';
import { useMemo, useState } from 'react';
import { plantsIn } from '@/shared/meals';
import type { MealsView } from '@/shared/meals';

export function useSelectedDay(meals: MealsView) {
  const [selected, setSelected] = useState(meals.now);
  const key = dateKey(selected);
  const isToday = key === dateKey(meals.now);
  return useMemo(() => {
    const dayMeals = isToday ? meals.today : meals.allMeals.filter((meal) => meal.day === key);
    return {
      selected,
      setSelected,
      isToday,
      weekday: selected.toLocaleDateString('en-GB', { weekday: 'long' }),
      meals: dayMeals,
      grams: meals.fibreByDay[key] ?? 0,
      plants: plantsIn(dayMeals).length,
    };
  }, [isToday, key, meals, selected]);
}

export type SelectedDay = ReturnType<typeof useSelectedDay>;
