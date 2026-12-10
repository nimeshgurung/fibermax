import { useMemo } from 'react';
import { useMeals } from '@/shared/meals';
import { plantsInOrder } from './plants.utils';

const DAYS_PER_WEEK = 7;

const twoDigits = (value: number) => String(value).padStart(2, '0');

function mondayOf(date: Date): Date {
  const back = (date.getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - back);
}

function dayKeyOf(date: Date): string {
  return `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;
}

export function useWeekPlants() {
  const { allMeals, added, now } = useMeals();
  return useMemo(() => {
    const monday = dayKeyOf(mondayOf(now));
    const beforeLogging = allMeals.filter((meal) => !added.includes(meal));
    return {
      week: plantsInOrder(allMeals, monday),
      weekBeforeLogging: plantsInOrder(beforeLogging, monday),
      ever: plantsInOrder(allMeals, ''),
      now,
    };
  }, [added, allMeals, now]);
}
