import type { FoodColourName } from '@fibermax/design-system';
import { eatenPlant } from '@/shared/plants';
import type { EatenPlant } from '@/shared/plants';
import type { WeekDay } from './challenges.types';

const DAYS = [
  ['M', 'Monday'],
  ['T', 'Tuesday'],
  ['W', 'Wednesday'],
  ['T', 'Thursday'],
  ['F', 'Friday'],
  ['S', 'Saturday'],
  ['S', 'Sunday'],
] as const;
const PLAN_WEEK = 1;
const BIFIDO_FIBRES = new Set(['inulin', 'beansugar']);

type MealLike = { day: string; foods: readonly { label: string; group: string }[] };

const twoDigits = (value: number) => String(value).padStart(2, '0');
const keyOf = (date: Date) =>
  `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;

function plantsOn(meals: readonly MealLike[], days: ReadonlySet<string>) {
  return meals
    .filter((meal) => days.has(meal.day))
    .flatMap((meal) => meal.foods.filter((food) => food.group !== 'not-plant'))
    .map((food) => eatenPlant(food.label).plant)
    .filter((plant) => plant !== null);
}

function weekDays(now: Date, meals: readonly MealLike[], byDay: Readonly<Record<string, number>>) {
  const today = (now.getDay() + 6) % 7;
  return DAYS.map(([letter, name], index): WeekDay => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - today + index);
    const key = keyOf(date);
    const pulses = plantsOn(meals, new Set([key])).some((plant) => plant.group === 'pulses');
    return {
      index,
      key,
      letter,
      name,
      date: date.getDate(),
      grams: byDay[key] ?? 0,
      hasPulses: index <= today && pulses,
    };
  });
}

function bifidoOf(meals: readonly MealLike[], days: readonly WeekDay[]): EatenPlant[] {
  const seen = new Map<string, EatenPlant>();
  plantsOn(meals, new Set(days.map((day) => day.key)))
    .filter((plant) => plant.fibres.some((fibre) => BIFIDO_FIBRES.has(fibre)))
    .forEach((plant) => {
      if (!seen.has(plant.name)) {
        seen.set(plant.name, {
          name: plant.name,
          kind: plant.kind,
          colour: plant.colour,
          plant,
        });
      }
    });
  return [...seen.values()];
}

type WeekInput = {
  now: Date;
  allMeals: readonly MealLike[];
  fibreByDay: Readonly<Record<string, number>>;
  todayPlants: readonly { label: string }[];
  todayGrams: number;
  goal: number;
  week: readonly EatenPlant[];
};

export function buildWeek({
  now,
  allMeals,
  fibreByDay,
  todayPlants,
  todayGrams,
  goal,
  week,
}: WeekInput) {
  const days = weekDays(now, allMeals, fibreByDay);
  const today = (now.getDay() + 6) % 7;
  const colours = new Set<FoodColourName>(
    todayPlants.flatMap((food) => eatenPlant(food.label).colour ?? []),
  );
  const month = new Date(now.getFullYear(), now.getMonth(), now.getDate() - today + 6);
  const monthName = month.toLocaleDateString('en-GB', { month: 'long' });
  const label = `Week ${PLAN_WEEK} · ${days[0]?.date ?? ''} to ${days[6]?.date ?? ''} ${monthName}`;
  return {
    days,
    today,
    todayGrams,
    target: goal,
    plants: week,
    colours,
    bifido: bifidoOf(allMeals, days),
    label,
    weekNumber: PLAN_WEEK,
    month: monthName,
  };
}

export type ChallengeWeek = ReturnType<typeof buildWeek>;
