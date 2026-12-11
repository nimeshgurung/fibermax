import type { Food } from '@/shared/meals';
import { andList, eatenPlant } from '@/shared/plants';
import {
  foodGrams,
  friends,
  groupEmoji,
  groupOfPlant,
  gutMilestones,
  leagueQueue,
  steadyFriendWeeks,
  youKind,
} from './challenges.data';
import type { DayMark, DaysRow, Ranked } from './challenges.types';

const DEFAULT_GRAMS = 3;
const TEENS = [11, 12, 13];

export function nth(n: number): string {
  const suffix = TEENS.includes(n % 100) ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th');
  return `${n}${suffix}`;
}

export function thousands(n: number): string {
  return Math.round(n).toLocaleString('en-GB');
}

function countWord(n: number): string {
  return ['No more', 'One more', 'Two more'][n] ?? `${n} more`;
}

export function toFood(name: string): Food {
  const plant = eatenPlant(name).plant;
  const group = plant ? (groupOfPlant[plant.group] ?? 'vegetables') : 'vegetables';
  const label = name.charAt(0).toUpperCase() + name.slice(1);
  return { label, grams: foodGrams[name] ?? DEFAULT_GRAMS, group, emoji: groupEmoji[group] };
}

function kindOfFriend(name: string): number {
  return friends.find((friend) => friend.name === name)?.kind ?? 0;
}

export function rankPeople(
  counts: Readonly<Record<string, number>>,
  mine: number | null,
  preview: boolean,
): Ranked[] {
  const people = Object.entries(counts).map(([name, count]) => ({
    name,
    count: preview ? 0 : count,
    kind: kindOfFriend(name),
    me: false,
    rank: 0,
  }));
  if (mine !== null) {
    people.push({ name: 'You', count: preview ? 0 : mine, kind: youKind, me: true, rank: 0 });
  }
  people.sort((a, b) => b.count - a.count || Number(b.me) - Number(a.me));
  const ranked: Ranked[] = [];
  people.forEach((person, index) => {
    const above = ranked[index - 1];
    ranked.push({
      ...person,
      rank: above?.count === person.count ? above.rank : index + 1,
    });
  });
  return ranked;
}

export function leagueGreeting(people: readonly Ranked[], preview: boolean): string {
  if (preview) return 'Fresh week. Everyone starts at zero, me included.';
  const me = people.find((person) => person.me);
  if (!me) return 'Your friends are racing to 30 plants. Fancy it?';
  const ahead = people.filter((person) => person.count > me.count).at(-1);
  if (!ahead) {
    return me.count >= 30
      ? 'Thirty plants! Your microbes are throwing a party.'
      : 'Top of the league. Keep it varied.';
  }
  return `Every plant counts. ${countWord(ahead.count - me.count + 1)} and you pass ${ahead.name}.`;
}

export function nextLeaguePlant(eatenKinds: ReadonlySet<number>): string | null {
  return leagueQueue.find((name) => !eatenKinds.has(eatenPlant(name).kind)) ?? null;
}

export function daysHit(days: readonly DayMark[]): number {
  return days.filter((day) => day === 1).length;
}

export function friendDays(today: number): DaysRow[] {
  return friends.map(({ name, kind }) => {
    const week = steadyFriendWeeks[name] ?? [];
    const days = week.map((hit, index): DayMark => (index > today ? null : hit ? 1 : 0));
    return { name, kind, days, me: false };
  });
}

export function sortDaysRows(rows: readonly DaysRow[]): DaysRow[] {
  return [...rows].sort((a, b) => daysHit(b.days) - daysHit(a.days) || Number(b.me) - Number(a.me));
}

type MilestoneView = {
  done: string;
  next: string;
  after: string | null;
  toGo: number;
  progress: number;
};

export function milestoneView(total: number): MilestoneView {
  const found = gutMilestones.findIndex(([at]) => total < at);
  const nextIndex = found < 0 ? gutMilestones.length - 1 : Math.max(1, found);
  const [from = 0, done = ''] = gutMilestones[nextIndex - 1] ?? [];
  const [to = 1, next = ''] = gutMilestones[nextIndex] ?? [];
  return {
    done,
    next,
    after: gutMilestones[nextIndex + 1]?.[1] ?? null,
    toGo: Math.max(0, to - total),
    progress: Math.min(1, Math.max(0, (total - from) / (to - from))),
  };
}

export function leagueAfterPlant(level: readonly string[], people: readonly Ranked[]) {
  const me = people.find((person) => person.me);
  if (!me) return { text: leagueGreeting(people, false), joy: false };
  const passed = level.filter(
    (name) => (people.find((p) => p.name === name)?.count ?? 0) < me.count,
  );
  if (me.count >= 30)
    return { text: 'Thirty plants! Your microbes are throwing a party.', joy: true };
  if (passed.length) {
    const text =
      me.rank === 1
        ? 'Top of the league! Nicely varied.'
        : `Passed ${andList(passed)}! ${nth(me.rank)} now.`;
    return { text, joy: true };
  }
  const tie = people.find((person) => !person.me && person.count === me.count);
  if (tie) return { text: `Level with ${tie.name}. One more?`, joy: false };
  return { text: leagueGreeting(people, false), joy: false };
}

export function daysLeftLabel(today: number): string {
  const left = 6 - today;
  if (left <= 0) return 'Last day';
  return left === 1 ? '1 day left' : `${left} days left`;
}

export function popsOn(trigger: unknown, skipFirst: boolean) {
  if (trigger === null || trigger === undefined || trigger === false) return false;
  return !(skipFirst && trigger === 0);
}

export function markKey(day: DayMark) {
  if (day === null) return 'later';
  return day === 1 ? 'hit' : 'miss';
}
