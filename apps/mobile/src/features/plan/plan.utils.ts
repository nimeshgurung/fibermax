import { roundGrams, totalGrams } from '@fibermax/api-contract';
import type { FoodColourName } from '@fibermax/design-system';
import { capitalise, orList } from '@/shared/plants';
import type { Board, PlanState, PlanTweak, Rung, RungKind } from './plan.types';

export const DAYS_TO_HABIT = 5;
const DAYS_PER_WEEK = 7;

const rowHeight: Readonly<Record<RungKind, number>> = {
  start: 66,
  habit: 76,
  you: 150,
  ghost: 76,
  goal: 104,
};
const rank: Readonly<Record<RungKind, number>> = { start: 0, habit: 1, you: 2, ghost: 3, goal: 4 };
const PAST_GOAL_ROW = 22;
const column = { you: 74, goal: 76, start: 62, left: 58, right: 98 } as const;
const YOU_LIFT = 34;
const GOAL_DROP = 10;

export const usualGrams = (plan: PlanState) => roundGrams(plan.base + totalGrams(plan.habits));

export const doneCount = (tweak: PlanTweak) => tweak.days.filter(Boolean).length;

type Step = Omit<Rung, 'x' | 'y' | 'middle'> & { order: number };

function steps(plan: PlanState): Step[] {
  const out: Step[] = [{ kind: 'start', grams: plan.base, pastGoal: false, order: 0 }];
  let grams = plan.base;
  for (const habit of plan.habits) {
    grams = roundGrams(grams + habit.grams);
    out.push({
      kind: 'habit',
      grams,
      tweak: habit,
      pastGoal: grams >= plan.goal,
      order: out.length,
    });
  }
  out.push({ kind: 'you', grams, pastGoal: false, order: out.length });
  for (const tweak of plan.tweaks.filter((each) => each.state === 'active')) {
    grams = roundGrams(grams + tweak.grams);
    out.push({ kind: 'ghost', grams, tweak, pastGoal: grams >= plan.goal, order: out.length });
  }
  out.push({ kind: 'goal', grams: plan.goal, reach: grams, pastGoal: false, order: out.length });
  return out.sort((a, b) => a.grams - b.grams || rank[a.kind] - rank[b.kind] || a.order - b.order);
}

const fixed = (value: number) => Number(value.toFixed(1));

function smoothPath(points: readonly (readonly [number, number])[]): string {
  const [first] = points;
  if (!first || points.length < 2) return '';
  let d = `M${first[0]},${first[1]}`;
  for (let index = 0; index < points.length - 1; index += 1) {
    const b = points[index] ?? first;
    const a = points[index - 1] ?? b;
    const c = points[index + 1] ?? b;
    const e = points[index + 2] ?? c;
    d += `C${fixed(b[0] + (c[0] - a[0]) / 6)},${fixed(b[1] + (c[1] - a[1]) / 6)} ${fixed(c[0] - (e[0] - b[0]) / 6)},${fixed(c[1] - (e[1] - b[1]) / 6)} ${c[0]},${c[1]}`;
  }
  return d;
}

function columnFor(kind: RungKind, zigzag: number): number {
  if (kind === 'you' || kind === 'goal' || kind === 'start') return column[kind];
  return zigzag % 2 ? column.left : column.right;
}

export function layoutBoard(plan: PlanState): Board {
  const ordered = steps(plan);
  const heightOf = (step: Step) => rowHeight[step.kind] + (step.pastGoal ? PAST_GOAL_ROW : 0);
  const height = ordered.reduce((sum, step) => sum + heightOf(step), 0);
  let y = height;
  let zigzag = 0;
  const rungs: Rung[] = ordered.map((step) => {
    const h = heightOf(step);
    const middle = y - h / 2;
    const x = columnFor(step.kind, step.kind === 'habit' || step.kind === 'ghost' ? zigzag++ : 0);
    const cy =
      step.kind === 'you' ? y - YOU_LIFT : step.kind === 'goal' ? middle + GOAL_DROP : middle;
    y -= h;
    return {
      kind: step.kind,
      grams: step.grams,
      tweak: step.tweak,
      reach: step.reach,
      pastGoal: step.pastGoal,
      x,
      y: cy,
      middle,
    };
  });
  const points = rungs.map((rung) => [rung.x, rung.y] as const);
  const youIndex = rungs.findIndex((rung) => rung.kind === 'you');
  return {
    rungs,
    height,
    road: smoothPath(points),
    walked: smoothPath(points.slice(0, youIndex + 1)),
    youY: rungs[youIndex]?.y ?? 0,
  };
}

const COUNT_WORDS = ['three', 'four', 'five', 'six', 'seven'];

export function projection(plan: PlanState) {
  const active = plan.tweaks.filter((tweak) => tweak.state === 'active');
  if (!active.length) return null;
  const grams = roundGrams(usualGrams(plan) + totalGrams(active));
  const count = active.length;
  const lead =
    count === 1
      ? 'If it sticks: '
      : count === 2
        ? 'If both stick: '
        : `If all ${COUNT_WORDS[count - 3] ?? String(count)} stick: `;
  return { lead, grams, reached: grams >= plan.goal ? goalWords(grams, plan.goal) : null };
}

const goalWords = (grams: number, goal: number) =>
  grams === goal ? 'That’s your goal' : 'Past your goal';

type LineParts = { lead?: string; strong?: string; tail?: string };

export function habitLine(tweak: PlanTweak, todayIndex: number): LineParts {
  const done = doneCount(tweak);
  const need = DAYS_TO_HABIT - done;
  const open = tweak.days.filter((day, index) => index >= todayIndex && !day).length;
  if (done >= DAYS_TO_HABIT) return { lead: 'Five days. It’s a habit now.' };
  if (need > open)
    return { lead: 'Every day you do it counts. ', strong: 'It carries on next week.' };
  return {
    strong: need === 1 ? '1 more day' : `${need} more days`,
    tail: ' this week to make it a habit',
  };
}

export function weekLabel(week: number, today: Date): string {
  const back = (today.getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK;
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - back);
  const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
  const month = sunday.toLocaleDateString('en-GB', { month: 'long' });
  return `Week ${week} · ${monday.getDate()} to ${sunday.getDate()} ${month}`;
}

export function todayIndexOf(today: Date): number {
  return (today.getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK;
}

export function varietyWords(count: number, goal: number, goalMet: boolean) {
  const left = goal - count;
  if (goalMet) {
    return {
      title: `of ${goal} plants this week`,
      note:
        left <= 0
          ? 'That’s your variety goal. Every plant from here is a bonus.'
          : `Your goal now. ${left} more to go this week.`,
    };
  }
  return {
    title: count === 1 ? 'different plant this week' : 'different plants this week',
    note: `Each one feeds its own kind of microbe. Aim for ${goal} a week.`,
  };
}

export const weekColours: readonly {
  id: FoodColourName;
  short: string;
  label: string;
  lower: string;
}[] = [
  { id: 'green', short: 'Green', label: 'Green', lower: 'green' },
  { id: 'red', short: 'Red', label: 'Red', lower: 'red' },
  { id: 'orange', short: 'Orange', label: 'Orange', lower: 'orange' },
  { id: 'yellow', short: 'Yellow', label: 'Yellow', lower: 'yellow' },
  { id: 'purple', short: 'Purple', label: 'Purple', lower: 'purple' },
  {
    id: 'brown',
    short: 'Grains',
    label: 'Grains, seeds and beans',
    lower: 'grains, seeds or beans',
  },
];

export function missingColours(eaten: ReadonlySet<string>) {
  const miss = weekColours.filter((colour) => !eaten.has(colour.id)).map((colour) => colour.lower);
  if (!miss.length)
    return { title: 'Every colour this week.', note: 'Your microbes are throwing a party.' };
  if (miss.length === weekColours.length) {
    return { title: 'No colours yet this week.', note: 'Each colour feeds different microbes.' };
  }
  return {
    title: capitalise(`No ${orList(miss)} yet.`),
    note: 'Each colour feeds different microbes.',
  };
}

export function splitItalics(text: string): { text: string; italic: boolean }[] {
  return text
    .split(/_(.+?)_/)
    .map((part, index) => ({ text: part, italic: index % 2 === 1 }))
    .filter((part) => part.text.length > 0);
}

export type DayLook = 'locked-done' | 'locked' | 'today-done' | 'today' | 'done' | 'later' | 'past';

export function dayLook(
  index: number,
  todayIndex: number,
  done: boolean,
  locked: boolean,
): DayLook {
  if (locked) return done ? 'locked-done' : 'locked';
  if (index === todayIndex) return done ? 'today-done' : 'today';
  if (done) return 'done';
  return index > todayIndex ? 'later' : 'past';
}

export function dayState(index: number, todayIndex: number, done: boolean): string {
  if (done) return 'done';
  return index > todayIndex ? 'still to come' : 'not done';
}

export function tweakRungWords(rung: Rung, goal: number, week: number) {
  const grams = rung.tweak?.grams ?? 0;
  const ghost = rung.kind === 'ghost';
  const since = rung.tweak?.since ?? week;
  const habitRest = rung.pastGoal
    ? ` · a habit: ${rung.grams} g`
    : ` · a habit since week ${since}`;
  return {
    title: rung.tweak?.title ?? '',
    ghost,
    strong: `+${grams} g`,
    rest: ghost ? ` if it sticks: ${rung.grams} g` : habitRest,
    yay: rung.pastGoal ? goalWords(rung.grams, goal) : null,
  };
}

type SpotInput = {
  index: number;
  columns: number;
  cell: number;
  gap: number;
  inner: number;
  inset: number;
  rowHeight: number;
  tileHeight: number;
  popHeight: number;
  roomAbove: boolean;
};

const POP_GAP = 12;
const ARROW_MARGIN = 30;
const BELOW_NUDGE = 2;

export function popoverSpot(input: SpotInput) {
  const row = Math.floor(input.index / input.columns);
  const column = input.index % input.columns;
  const tileTop = row * input.rowHeight;
  const centre = input.inset + column * (input.cell + input.gap) + input.cell / 2;
  const arrowX = Math.min(Math.max(centre, ARROW_MARGIN), input.inner - ARROW_MARGIN);
  const top = input.roomAbove
    ? tileTop - POP_GAP - input.popHeight
    : tileTop + input.tileHeight + POP_GAP - BELOW_NUDGE;
  return { top, arrowX, below: !input.roomAbove, height: input.popHeight };
}

export function plantTileShare(open: boolean, isNew: boolean): number {
  if (open) return 0.34;
  return isNew ? 0.3 : 0.14;
}

const FUR_CURVE = 0.62;
const DULLEST_FUR = 0.3;
const BRIGHTEST_FUR = 1.04;

export function furSaturationFor(usual: number, goal: number): number {
  const mood = Math.min(1, Math.max(0, usual / goal)) ** FUR_CURVE;
  return Math.min(1, DULLEST_FUR + (BRIGHTEST_FUR - DULLEST_FUR) * mood);
}

const VIEW_TOP = 158;
const VIEW_BOTTOM = 684;
const VIEW_MARGIN = 6;

export function popsAbove(iconTop: number, blockHeight: number, popHeight: number): boolean {
  return (
    iconTop - POP_GAP - popHeight >= VIEW_TOP ||
    iconTop + blockHeight + POP_GAP + popHeight > VIEW_BOTTOM
  );
}

export function scrollToReveal(top: number, height: number): number {
  if (top < VIEW_TOP + VIEW_MARGIN) return top - VIEW_TOP - VIEW_MARGIN;
  if (top + height > VIEW_BOTTOM - VIEW_MARGIN) return top + height - VIEW_BOTTOM + VIEW_MARGIN;
  return 0;
}

export type PaneStep = 'stay' | 'jump' | 'return' | 'leave';

export function paneStep<Pane>(
  chosen: Pane,
  settled: Pane,
  next: Pane,
  reduceMotion: boolean,
): PaneStep {
  if (next === chosen) return 'stay';
  if (reduceMotion) return 'jump';
  return next === settled ? 'return' : 'leave';
}
