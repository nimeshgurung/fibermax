import { useCallback, useState } from 'react';
import { steadyMeals } from '../challenges.data';
import {
  eatSteadyMeal,
  getChallenges,
  joinChallenge,
  logFoods,
  useChallenges,
} from '../challenges.store';
import { useHero } from '../kit/useHero.hook';
import type { ChallengeWeek } from '../week.utils';
import { useChallengeWeek } from '../useChallengeWeek.hook';
import { steadyLine } from './steady.utils';
import { useSteadyDays } from './useSteadyDays.hook';

function greeting(joined: boolean, week: ChallengeWeek) {
  if (!joined) return 'Hit your target on as many days as you can.';
  return week.todayGrams >= week.target ? 'Today’s done.' : 'Today’s a fresh cup.';
}

function dayLine(index: number, week: ChallengeWeek): string {
  const day = week.days[index];
  if (!day) return '';
  if (index > week.today) return `${day.date} ${week.month}. Nothing to do yet.`;
  if (day.grams >= week.target) return `${day.name}: target hit.`;
  return `${day.name}: ${day.grams} g.`;
}

export function useSteady() {
  const state = useChallenges();
  const week = useChallengeWeek();
  const days = useSteadyDays(week);
  const joined = state.joined.steady;
  const { hero, say } = useHero(greeting(joined, week));
  const [hitBeat, setHitBeat] = useState(0);

  const join = useCallback(() => {
    joinChallenge('steady');
    say('You’re in. Monday already counts.', true);
  }, [say]);

  const logNext = useCallback(() => {
    const meal = steadyMeals[getChallenges().steadyMeals];
    if (!meal) return;
    const before = week.todayGrams;
    const meals = logFoods(meal.foods);
    eatSteadyMeal();
    const after = before + meals.foods.reduce((sum, food) => sum + food.grams, 0);
    const line = steadyLine(before, after, week.target);
    if (line.hit) setHitBeat((beat) => beat + 1);
    say(line.text, line.hit);
  }, [say, week.target, week.todayGrams]);

  const tapDay = useCallback(
    (index: number) => {
      say(index === week.today ? greeting(joined, week) : dayLine(index, week));
    },
    [joined, say, week],
  );

  const next = steadyMeals[state.steadyMeals];
  const action = !joined
    ? { label: 'Join', onPress: join }
    : next
      ? { label: `Log ${next.name}`, onPress: logNext }
      : { label: 'Done for today', done: true, onPress: logNext };

  return { state, week, days, hero, action, tapDay, hitBeat, joined };
}
