import { useCallback, useEffect, useMemo } from 'react';
import { leagueClimbAfter, leagueClimber } from '../challenges.data';
import {
  climbLeague,
  getChallenges,
  joinChallenge,
  logFoods,
  markFresh,
  setLeaguePreview,
  useChallenges,
} from '../challenges.store';
import {
  leagueAfterPlant,
  leagueGreeting,
  nextLeaguePlant,
  nth,
  rankPeople,
} from '../challenges.utils';
import { useHero } from '../kit/useHero.hook';
import { useChallengeWeek } from '../useChallengeWeek.hook';

export function useLeague() {
  const state = useChallenges();
  const week = useChallengeWeek();
  const mine = week.plants.length;
  const joined = state.joined.league;
  const people = useMemo(
    () => rankPeople(state.leagueCounts, joined ? mine : null, state.leaguePreview),
    [joined, mine, state.leagueCounts, state.leaguePreview],
  );
  const { hero, say } = useHero(leagueGreeting(people, state.leaguePreview));

  useEffect(() => {
    setLeaguePreview(false);
    markFresh(null);
    const timer = setTimeout(() => {
      climbLeague(leagueClimber);
    }, leagueClimbAfter);
    return () => {
      clearTimeout(timer);
    };
  }, []);

  const join = useCallback(() => {
    joinChallenge('league');
    setLeaguePreview(false);
    const ranked = rankPeople(getChallenges().leagueCounts, mine, false);
    const me = ranked.find((person) => person.me);
    say(
      `You’re in, ${nth(me?.rank ?? ranked.length)} of ${ranked.length}. Every plant counts.`,
      true,
    );
  }, [mine, say]);

  const addPlant = useCallback(() => {
    const name = nextLeaguePlant(new Set(week.plants.map((plant) => plant.kind)));
    if (!name) return;
    const counts = getChallenges().leagueCounts;
    const level = Object.keys(counts).filter((friend) => counts[friend] === mine);
    const meal = logFoods([name]);
    const after = rankPeople(counts, mine + 1, false);
    markFresh(meal.foods.length ? mine + 1 : null);
    const line = leagueAfterPlant(level, after);
    say(line.text, line.joy);
  }, [mine, say, week.plants]);

  const togglePreview = useCallback(() => {
    const next = !getChallenges().leaguePreview;
    setLeaguePreview(next);
    const ranked = rankPeople(getChallenges().leagueCounts, joined ? mine : null, next);
    say(leagueGreeting(ranked, next));
  }, [joined, mine, say]);

  const action = !joined
    ? { label: 'Join the league', onPress: join }
    : state.leaguePreview
      ? { label: 'Monday preview', done: true, onPress: join }
      : { label: 'Log a new plant', onPress: addPlant };

  return { state, week, people, hero, action, togglePreview, mine };
}
