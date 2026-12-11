import { weeklyTarget } from '../challenges.data';
import type { ChallengesState, Ranked } from '../challenges.types';
import { daysLeftLabel, nth } from '../challenges.utils';

function friendKinds(name: string, count: number): number[] {
  let seed = name.length * 97 + name.charCodeAt(0);
  const kinds: number[] = [];
  while (kinds.length < count) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const kind = Math.floor((seed / 4294967296) * 25);
    if (!kinds.includes(kind) || kinds.length > 24) kinds.push(kind);
  }
  return kinds;
}

export type LeagueLine = {
  person: Ranked;
  kinds: readonly number[];
  fresh: number | null;
  divider: boolean;
};

export function leagueRows(
  people: readonly Ranked[],
  myKinds: readonly number[],
  fresh: number | null,
): LeagueLine[] {
  return people.map((person, index) => {
    const above = people[index - 1];
    const mine = person.me
      ? { kinds: myKinds, fresh }
      : { kinds: friendKinds(person.name, person.count), fresh: null };
    return { person, ...mine, divider: Boolean(above && !above.me && !person.me) };
  });
}

export function rowView({ person, kinds, fresh }: LeagueLine, beadsWidth: number) {
  const spark = fresh
    ? { id: fresh, x: ((fresh - 0.5) / weeklyTarget) * beadsWidth, kind: kinds[fresh - 1] ?? 0 }
    : null;
  return {
    label: `${nth(person.rank)}: ${person.name}, ${person.count} plants`,
    popOn: person.me ? 'me' : null,
    bumpOn: person.me ? fresh : person.count,
    beads: kinds.slice(0, person.count),
    spark,
  };
}

export function leaguePage(
  state: ChallengesState,
  week: { weekNumber: number; today: number },
  people: readonly Ranked[],
) {
  const joined = state.joined.league;
  const preview = state.leaguePreview;
  const me = people.find((person) => person.me);
  return {
    lastWeek: preview && joined ? (me?.rank ?? people.length) : null,
    tag: preview ? `Week ${week.weekNumber + 1} starts` : daysLeftLabel(week.today),
    plants: joined && !preview,
  };
}
