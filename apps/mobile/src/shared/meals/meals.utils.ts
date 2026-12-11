import { roundGrams, totalGrams } from '@fibermax/api-contract';
import type { FoodGroup, TallyFood } from '@fibermax/api-contract';
import type { UsualFood } from '@/shared/profile';
import type { Meal } from '@fibermax/design-system';
import { groupEmoji, pastWeekMenus, usualMealMinutes } from './meals.data';
import type { Food, LoggedMeal } from './meals.types';
import { microbeKindByWord, microbeKindCount } from './microbe-kinds.data';

function labelHash(label: string): number {
  let total = 0;
  for (const letter of label) total = (total * 31 + letter.charCodeAt(0)) >>> 0;
  return total;
}

export function microbeKind(food: Food): number {
  if (food.group === 'not-plant') return -1;
  const label = food.label.toLowerCase();
  const known = microbeKindByWord.find(([word]) => label.includes(word));
  return known ? known[1] : labelHash(label) % microbeKindCount;
}

export function colonyFoods(meals: readonly LoggedMeal[]): { grams: number; kind: number }[] {
  return [...meals]
    .reverse()
    .flatMap((meal) => meal.foods.map((food) => ({ grams: food.grams, kind: microbeKind(food) })));
}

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

function familyOf(group: FoodGroup): number | null {
  return groupFamily[group];
}

function isPlant(food: Food): boolean {
  return food.group !== 'not-plant';
}

function mealGrams(meals: readonly LoggedMeal[]): number {
  return totalGrams(meals.flatMap((meal) => meal.foods));
}

export function plantsIn(meals: readonly LoggedMeal[]): readonly Food[] {
  const byLabel = new Map<string, Food>();
  meals.forEach((meal) => {
    meal.foods.filter(isPlant).forEach((food) => {
      const key = food.label.trim().toLocaleLowerCase();
      if (!byLabel.has(key)) byLabel.set(key, food);
    });
  });
  return [...byLabel.values()];
}

function fromTally(food: TallyFood): Food {
  return { label: food.label, grams: food.grams, group: food.group, emoji: groupEmoji[food.group] };
}

function usualMealMinute(meal: number): number {
  return usualMealMinutes[Math.min(meal, usualMealMinutes.length - 1)] ?? 0;
}

function usualDayMeals(foods: readonly UsualFood[], day: string): LoggedMeal[] {
  return foods.map((food, index) => ({
    id: `${day}-usual-${index}`,
    day,
    minute: usualMealMinute(food.meal ?? index),
    foods: [fromTally(food)],
  }));
}

export function pastWeekMeals(today: Date): LoggedMeal[] {
  return pastWeekMenus.flatMap((menu, daysBack) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - daysBack - 1);
    const day = dayKey(date);
    return menu.map((meal, index) => ({
      id: `${day}-past-${index}`,
      day,
      minute: meal.minute,
      foods: meal.foods,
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
    byDay[meal.day] = roundGrams((byDay[meal.day] ?? 0) + mealGrams([meal]));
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
  return [...meals]
    .reverse()
    .sort((first, second) => second.day.localeCompare(first.day) || second.minute - first.minute);
}

type LoggedDays = {
  added: readonly LoggedMeal[];
  past: readonly LoggedMeal[];
};

export function summariseMeals(logged: LoggedDays, usualFoods: readonly UsualFood[], now: Date) {
  const todayKey = dayKey(now);
  const today = newestFirst([
    ...usualDayMeals(usualFoods, todayKey),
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
