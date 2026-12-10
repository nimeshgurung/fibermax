import type { FoodGroup, TallyFood } from '@fibermax/api-contract';
import type { Meal } from '@fibermax/design-system';
import { foodCatalogue, groupEmoji, pastWeekMenus, usualMealMinutes } from './meals.data';
import type { Food, LoggedMeal } from './meals.types';

const MINUTES_PER_HOUR = 60;
const DAYS_PER_WEEK = 7;

const groupFamily: Readonly<Record<FoodGroup, number | null>> = {
  grains: 4,
  legumes: 7,
  vegetables: 3,
  fruit: 0,
  'nuts-seeds': 1,
  'not-plant': null,
};

const twoDigits = (value: number) => String(value).padStart(2, '0');

export function dayKey(date: Date): string {
  return `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;
}

export function minuteOfDay(date: Date): number {
  return date.getHours() * MINUTES_PER_HOUR + date.getMinutes();
}

function clockTime(minute: number): string {
  return `${twoDigits(Math.floor(minute / MINUTES_PER_HOUR))}:${twoDigits(minute % MINUTES_PER_HOUR)}`;
}

export function familyOf(group: FoodGroup): number | null {
  return groupFamily[group];
}

function isPlant(food: Food): boolean {
  return food.group !== 'not-plant';
}

function mealGrams(meals: readonly LoggedMeal[]): number {
  return meals.reduce(
    (total, meal) => total + meal.foods.reduce((sum, food) => sum + food.grams, 0),
    0,
  );
}

export function plantsIn(meals: readonly LoggedMeal[]): readonly Food[] {
  const byLabel = new Map<string, Food>();
  meals.forEach((meal) => {
    meal.foods.filter(isPlant).forEach((food) => {
      if (!byLabel.has(food.label)) byLabel.set(food.label, food);
    });
  });
  return [...byLabel.values()];
}

function fromTally(food: TallyFood): Food {
  return { label: food.label, grams: food.grams, group: food.group, emoji: groupEmoji[food.group] };
}

function usualMealsSoFar(
  foods: readonly TallyFood[],
  day: string,
  nowMinute: number,
): LoggedMeal[] {
  return foods
    .map((food, index) => ({
      id: `${day}-usual-${index}`,
      day,
      minute: usualMealMinutes[index] ?? usualMealMinutes.at(-1) ?? 0,
      foods: [fromTally(food)],
    }))
    .filter((meal, index) => index === 0 || meal.minute <= nowMinute);
}

function catalogueFood(label: string): Food[] {
  const food = foodCatalogue.find((entry) => entry.label === label);
  return food ? [food] : [];
}

export function pastWeekMeals(today: Date): LoggedMeal[] {
  return pastWeekMenus.flatMap((menu, daysBack) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - daysBack - 1);
    const day = dayKey(date);
    return menu.map((labels, index) => ({
      id: `${day}-past-${index}`,
      day,
      minute: usualMealMinutes[index] ?? 0,
      foods: labels.flatMap(catalogueFood),
    }));
  });
}

function weekDayKeys(today: Date): readonly string[] {
  const back = (today.getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK;
  return Array.from({ length: back + 1 }, (_, index) =>
    dayKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() - back + index)),
  );
}

function gramsByDay(meals: readonly LoggedMeal[]): Record<string, number> {
  const byDay: Record<string, number> = {};
  meals.forEach((meal) => {
    byDay[meal.day] = (byDay[meal.day] ?? 0) + mealGrams([meal]);
  });
  return byDay;
}

export function toMealRow(meal: LoggedMeal): Meal {
  return {
    id: meal.id,
    time: clockTime(meal.minute),
    items: meal.foods.map((food) => ({
      name: food.label,
      grams: food.grams,
      family: familyOf(food.group),
    })),
    emoji: meal.photo ? undefined : meal.foods[0]?.emoji,
    sticker: meal.photo ? { source: meal.photo } : undefined,
  };
}

function newestFirst(meals: readonly LoggedMeal[]): LoggedMeal[] {
  return [...meals].reverse().sort((first, second) => second.minute - first.minute);
}

type LoggedDays = {
  added: readonly LoggedMeal[];
  past: readonly LoggedMeal[];
};

export function summariseMeals(logged: LoggedDays, usualFoods: readonly TallyFood[], now: Date) {
  const todayKey = dayKey(now);
  const today = newestFirst([
    ...usualMealsSoFar(usualFoods, todayKey, minuteOfDay(now)),
    ...logged.added.filter((meal) => meal.day === todayKey),
  ]);
  const thisWeek = new Set(weekDayKeys(now));
  const all = [...logged.past, ...today];
  return {
    today,
    todayGrams: mealGrams(today),
    todayPlants: plantsIn(today),
    weekPlants: plantsIn(all.filter((meal) => thisWeek.has(meal.day))),
    fibreByDay: gramsByDay(all),
    allMeals: newestFirst(all),
  };
}
