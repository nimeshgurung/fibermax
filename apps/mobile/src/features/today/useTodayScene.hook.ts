import { colonyKinds } from '@fibermax/design-system';
import { useMemo } from 'react';
import { colonyFoods, microbeKind } from '@/shared/meals';
import { greeting, pastDayLine, shownPose } from './today.utils';
import type { SelectedDay } from './useSelectedDay.hook';
import type { TodayRun } from './useTodayRun.hook';

export function useTodayScene(run: TodayRun, day: SelectedDay) {
  const { feeding, speech, meals, override } = run;
  const eatenGrams = feeding.eaten.reduce((sum, food) => sum + food.grams, 0);
  const grams = day.grams + (day.isToday ? eatenGrams : 0);
  const kinds = useMemo(() => {
    const growing = day.isToday ? run.growing : [];
    return colonyKinds([
      ...colonyFoods(day.meals),
      ...growing.map((food) => ({ grams: food.grams, kind: microbeKind(food) })),
    ]);
  }, [day.isToday, day.meals, run.growing]);
  const line =
    speech.held ?? (day.isToday ? greeting(grams, meals.goal) : pastDayLine(day.weekday, grams));
  const pose = shownPose(override, grams, meals.goal);
  return { grams, kinds, line, pose };
}
