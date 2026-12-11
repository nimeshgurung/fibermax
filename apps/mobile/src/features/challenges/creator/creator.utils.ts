import { beanNeed, bifidoNext, rainbow } from '../challenges.data';
import type { ChallengesState, CreatorChallenge, CreatorId } from '../challenges.types';
import { capitalise } from '@/shared/plants';
import { thousands } from '../challenges.utils';
import type { ChallengeWeek } from '../week.utils';

type CreatorStep = { label: string; foods: readonly string[] } | null;

type CreatorView = { have: number; next: CreatorStep; when: string };

export function beanDays(week: ChallengeWeek, state: ChallengesState): number[] {
  return week.days.map((day) => (state.beanExtra[day.index] || day.hasPulses ? 1 : 0));
}

export function beanToday(week: ChallengeWeek, state: ChallengesState): number {
  return state.beanToday ?? week.today;
}

function beanView(week: ChallengeWeek, state: ChallengesState): CreatorView {
  const days = beanDays(week, state);
  const today = beanToday(week, state);
  const left = 6 - week.today;
  const when =
    left > 0 ? `This week · ${left === 1 ? '1 day' : `${left} days`} left` : 'This week · last day';
  const have = days.filter(Boolean).length;
  if (days[today]) return { have, next: null, when };
  const dayName = week.days[today]?.name ?? 'Saturday';
  return {
    have,
    when,
    next: {
      label: today === week.today ? 'Log beans today' : `Log beans on ${dayName}`,
      foods: ['chickpeas'],
    },
  };
}

function rainbowView(week: ChallengeWeek): CreatorView {
  const have = rainbow.filter((colour) => week.colours.has(colour.id)).length;
  const miss = rainbow.find((colour) => !week.colours.has(colour.id));
  return {
    have,
    when: 'Any one day this week',
    next: miss ? { label: `Log ${miss.food}`, foods: [miss.food] } : null,
  };
}

function bifidoView(week: ChallengeWeek): CreatorView {
  const names = new Set(week.bifido.map((plant) => plant.name));
  const name = bifidoNext.find((candidate) => !names.has(candidate));
  return {
    have: Math.min(5, week.bifido.length),
    when: 'From Collections · this week',
    next: name ? { label: `Log ${name}`, foods: [name] } : null,
  };
}

export function creatorView(
  challenge: CreatorChallenge,
  week: ChallengeWeek,
  state: ChallengesState,
): CreatorView {
  if (challenge.id === 'bean') return beanView(week, state);
  if (challenge.id === 'rainbow') return rainbowView(week);
  return bifidoView(week);
}

export function canSkipBeans(week: ChallengeWeek, state: ChallengesState): boolean {
  const today = beanToday(week, state);
  return (
    state.joined.bean &&
    !state.finished.bean &&
    today === week.today &&
    week.today < 5 &&
    Boolean(beanDays(week, state)[today]) &&
    beanDays(week, state).filter(Boolean).length < beanNeed
  );
}

export function joinLine(have: number): string {
  if (!have) return 'You’re in. First one’s the best one.';
  return `You’re in, and ${have} already count${have === 1 ? 's' : ''}.`;
}

export type CreatorFresh = { id: CreatorId; index: number; beat: number };

export function nextFresh(now: CreatorFresh | null, id: CreatorId, index: number): CreatorFresh {
  return { id, index, beat: (now?.beat ?? 0) + 1 };
}

export function stepPlan(challenge: CreatorChallenge, week: ChallengeWeek, state: ChallengesState) {
  const view = creatorView(challenge, week, state);
  if (!view.next) return null;
  const bean = challenge.id === 'bean';
  const today = beanToday(week, state);
  const after = view.have + 1;
  const left = challenge.need - after;
  return {
    beanDay: bean && today !== week.today ? today : null,
    foods: view.next.foods,
    index: bean ? today : view.have,
    finish: left <= 0,
    line: `${after} of ${challenge.need}. ${left === 1 ? 'One more!' : 'Keep going.'}`,
  };
}

function footWords(done: boolean, toGo: number, count: number) {
  if (done) return { lead: 'Done. ', rest: 'Nicely played.' };
  return { lead: `${toGo} to go`, rest: ` · ${thousands(count)} joined` };
}

function tagLabel(done: boolean, joined: boolean, have: number, challenge: CreatorChallenge) {
  if (done) return 'Finished';
  return joined ? `${have} of ${challenge.need}` : `${thousands(challenge.joinedCount)} in`;
}

function buttonLabel(joined: boolean, done: boolean, next: CreatorStep) {
  if (!joined) return 'Join';
  return done || next === null ? null : next.label;
}

export function creatorCard(
  challenge: CreatorChallenge,
  week: ChallengeWeek,
  state: ChallengesState,
  fresh: CreatorFresh | null,
) {
  const joined = state.joined[challenge.id];
  const done = state.finished[challenge.id];
  const view = creatorView(challenge, week, state);
  const mine = fresh?.id === challenge.id ? fresh : null;
  return {
    joined,
    done,
    when: view.when,
    mine,
    beat: mine ? mine.beat : 0,
    on: done || joined,
    tag: tagLabel(done, joined, view.have, challenge),
    foot: joined ? footWords(done, challenge.need - view.have, challenge.joinedCount) : null,
    button: buttonLabel(joined, done, view.next),
    skip: challenge.id === 'bean' && canSkipBeans(week, state),
  };
}

export function beanKey(bean: { done: boolean; today: boolean; later: boolean }) {
  if (bean.done) return 'done';
  if (bean.later) return 'later';
  return bean.today ? 'today' : 'open';
}

export function bifidoSlots(week: ChallengeWeek, fresh: { index: number; beat: number } | null) {
  const foods = week.bifido.slice(0, 5);
  return Array.from({ length: 5 }, (_, index) => {
    const food = foods[index];
    return {
      key: food ? food.name : `empty-${index}`,
      kind: food ? food.kind : 5,
      label: food ? capitalise(food.name) : 'Empty',
      empty: !food,
      popBeat: fresh?.index === index ? fresh.beat : null,
    };
  });
}
