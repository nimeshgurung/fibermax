import type { DayMark, WeekDay } from '../challenges.types';

function cupLabel(day: WeekDay, mark: DayMark) {
  if (mark === null) return `${day.name}: still to come`;
  return `${day.name}: ${mark === 1 ? 'target hit' : `${day.grams} grams`}`;
}

type CupInput = { day: WeekDay; mark: DayMark; today: boolean; target: number; hitBeat: number };

export function cupView({ day, mark, today, target, hitBeat }: CupInput) {
  const later = mark === null;
  const hit = mark === 1;
  const extra = Math.round(day.grams - target);
  const fresh = today ? hitBeat : 0;
  return {
    later,
    hit,
    thin: mark === 0 && !today,
    extra: Math.max(0, extra),
    fill: later ? 0 : day.grams / Math.max(1, target),
    markBeat: hit ? fresh : 0,
    spillBeat: extra > 0 ? fresh : 0,
    label: cupLabel(day, mark),
  };
}

export function steadyLine(before: number, after: number, target: number) {
  if (before < target && after >= target) return { text: 'That’s today!', hit: true };
  if (before >= target) return { text: `${after} g today.`, hit: false };
  return { text: `${after} g. ${target - after} to go, no rush.`, hit: false };
}
