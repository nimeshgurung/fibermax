import { dateKey, useThemeControls } from '@fibermax/design-system';
import type { MascotHandle, MascotPose, Meal } from '@fibermax/design-system';
import { useEffect, useMemo, useState } from 'react';
import type { RefObject } from 'react';
import {
  FIBRE_GOAL,
  POKE_LINE,
  maxLines,
  pastDaysFibre,
  photoLunch,
  sampleFoods,
  toastBreakfast,
} from './fibre-preview.data';

const TIRED_BELOW_SHARE = 0.2;

const clockTime = (date: Date) =>
  new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(date);

const mealGrams = (meals: readonly Meal[]) =>
  meals.reduce((total, meal) => total + meal.items.reduce((sum, item) => sum + item.grams, 0), 0);

const plantCount = (meals: readonly Meal[]) =>
  new Set(
    meals.flatMap((meal) =>
      meal.items.filter((item) => item.family !== null).map((item) => item.name),
    ),
  ).size;

export function useFibreByDay(today: Date, todayGrams: number) {
  return useMemo(() => {
    const byDay: Record<string, number> = { [dateKey(today)]: todayGrams };
    pastDaysFibre.forEach((grams, index) => {
      const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - index - 1);
      byDay[dateKey(day)] = grams;
    });
    return byDay;
  }, [today, todayGrams]);
}

function useMeals(maxRef: RefObject<MascotHandle | null>) {
  const [meals, setMeals] = useState<readonly Meal[]>([toastBreakfast]);
  const [freshId, setFreshId] = useState<string | null>(null);
  const [logged, setLogged] = useState(0);
  const [poked, setPoked] = useState(false);

  const log = (meal: Meal) => {
    setMeals((current) => [meal, ...current]);
    setFreshId(meal.id);
    setLogged((count) => count + 1);
    setPoked(false);
    maxRef.current?.chew();
  };

  const addFood = () => {
    const food = sampleFoods[logged % sampleFoods.length];
    if (!food) return;
    const { emoji, ...item } = food;
    log({ id: `food-${logged}`, time: clockTime(new Date()), emoji, items: [item] });
  };

  const addPhoto = () => {
    const meal = { id: `photo-${logged}`, time: clockTime(new Date()), items: photoLunch };
    log({ ...meal, sticker: { emoji: '🥗' } });
  };

  const startAgain = () => {
    setMeals([toastBreakfast]);
    setFreshId(null);
    setPoked(false);
  };

  const poke = () => {
    setPoked(true);
    maxRef.current?.hop();
  };

  return { meals, freshId, poked, addFood, addPhoto, startAgain, poke };
}

export function useTodayScene(maxRef: RefObject<MascotHandle | null>) {
  const { setProgress } = useThemeControls();
  const [today] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(today);
  const [poseChoice, setPoseChoice] = useState<MascotPose | 'auto'>('auto');
  const scene = useMeals(maxRef);
  const grams = mealGrams(scene.meals);
  const fibreByDay = useFibreByDay(today, grams);

  useEffect(() => {
    setProgress(Math.min(1, grams / FIBRE_GOAL));
  }, [grams, setProgress]);

  return {
    ...scene,
    today,
    selectedDate,
    setSelectedDate,
    grams,
    fibreByDay,
    eatenInOrder: [...scene.meals].reverse().flatMap((meal) => meal.items),
    plants: plantCount(scene.meals),
    pose: scenePose(grams, poseChoice),
    poseChoice,
    setPoseChoice,
    line: maxLine(grams, scene.poked),
  };
}

function scenePose(grams: number, choice: MascotPose | 'auto'): MascotPose {
  if (choice !== 'auto') return choice;
  return grams / FIBRE_GOAL < TIRED_BELOW_SHARE ? 'tired' : 'idle';
}

function maxLine(grams: number, poked: boolean): string {
  if (poked) return POKE_LINE;
  return maxLines.find((entry) => grams < entry.below)?.line ?? '';
}

export type TodaySceneState = ReturnType<typeof useTodayScene>;
