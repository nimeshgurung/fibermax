import { useSyncExternalStore } from 'react';
import { logMeal } from '@/shared/meals';
import { beanBackfillDay, beanSkipTo, gutStartTotal, leagueStart } from './challenges.data';
import type { ChallengeId, ChallengesState, CreatorId } from './challenges.types';
import { toFood } from './challenges.utils';

const DAYS_PER_WEEK = 7;

function freshState(): ChallengesState {
  return {
    joined: {
      gut: false,
      league: false,
      steady: false,
      creator: false,
      bean: false,
      rainbow: false,
      bifido: false,
    },
    leagueCounts: { ...leagueStart },
    leaguePreview: false,
    freshCount: null,
    steadyMeals: 0,
    gutTotal: gutStartTotal,
    gutMeals: 0,
    gutMine: 0,
    beanExtra: Array.from({ length: DAYS_PER_WEEK }, () => 0),
    beanToday: null,
    finished: { bean: false, rainbow: false, bifido: false },
  };
}

const store = { state: freshState(), listeners: new Set<() => void>() };

function subscribe(listener: () => void) {
  store.listeners.add(listener);
  return () => store.listeners.delete(listener);
}

function update(change: Partial<ChallengesState>) {
  store.state = { ...store.state, ...change };
  for (const listener of store.listeners) listener();
}

export function getChallenges(): ChallengesState {
  return store.state;
}

export function useChallenges(): ChallengesState {
  return useSyncExternalStore(subscribe, getChallenges);
}

export function joinChallenge(id: ChallengeId | CreatorId) {
  update({ joined: { ...store.state.joined, [id]: true } });
}

export function logFoods(names: readonly string[]) {
  return logMeal(names.map(toFood));
}

export function setLeaguePreview(preview: boolean) {
  if (preview !== store.state.leaguePreview) update({ leaguePreview: preview });
}

export function climbLeague(name: string) {
  update({
    leagueCounts: {
      ...store.state.leagueCounts,
      [name]: (store.state.leagueCounts[name] ?? 0) + 1,
    },
  });
}

export function markFresh(kind: number | null) {
  update({ freshCount: kind });
}

export function eatSteadyMeal() {
  update({ steadyMeals: store.state.steadyMeals + 1 });
}

export function addToGut(plants: number) {
  update({ gutTotal: store.state.gutTotal + plants });
}

export function fedGut(microbes: number) {
  update({ gutMeals: store.state.gutMeals + 1, gutMine: store.state.gutMine + microbes });
}

export function markBeanDay(day: number) {
  update({ beanExtra: store.state.beanExtra.map((done, index) => (index === day ? 1 : done)) });
}

export function skipBeanWeek() {
  update({
    beanExtra: store.state.beanExtra.map((done, index) => (index === beanBackfillDay ? 1 : done)),
    beanToday: beanSkipTo,
  });
}

export function finishCreator(id: CreatorId) {
  update({ finished: { ...store.state.finished, [id]: true } });
}

export function resetChallenges() {
  update(freshState());
}
