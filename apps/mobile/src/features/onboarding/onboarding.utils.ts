import type { TallyFood, Tweak } from '@fibermax/api-contract';
import { typicalTweakGrams } from './onboarding.constants';

type SaidPiece = {
  key: string;
  text: string;
  food: number | null;
  spaceBefore: boolean;
};

type Span = { start: number; end: number; food: number | null };

const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

function foodSpans(said: string, foods: readonly TallyFood[]): Span[] {
  const lower = said.toLocaleLowerCase();
  const taken: Span[] = [];
  foods.forEach((food, index) => {
    const needle = food.words.trim().toLocaleLowerCase();
    if (!needle) return;
    let from = lower.indexOf(needle);
    while (from >= 0) {
      const span = { start: from, end: from + needle.length, food: index };
      if (!taken.some((other) => span.start < other.end && other.start < span.end)) {
        taken.push(span);
        return;
      }
      from = lower.indexOf(needle, from + 1);
    }
  });
  return taken.sort((a, b) => a.start - b.start);
}

function wordSpans(said: string, start: number, end: number): Span[] {
  const spans: Span[] = [];
  for (const match of said.slice(start, end).matchAll(/\S+/g)) {
    spans.push({
      start: start + match.index,
      end: start + match.index + match[0].length,
      food: null,
    });
  }
  return spans;
}

export function splitSaid(said: string, foods: readonly TallyFood[]): SaidPiece[] {
  const spans: Span[] = [];
  let cursor = 0;
  for (const food of foodSpans(said, foods)) {
    spans.push(...wordSpans(said, cursor, food.start), food);
    cursor = food.end;
  }
  spans.push(...wordSpans(said, cursor, said.length));
  return spans.map((span) => ({
    key: `${span.start}`,
    text: said.slice(span.start, span.end),
    food: span.food,
    spaceBefore: span.start > 0 && /\s/.test(said.charAt(span.start - 1)),
  }));
}

export function liveWords(said: string): SaidPiece[] {
  return wordSpans(said, 0, said.length).map((span) => ({
    key: `${span.start}`,
    text: said.slice(span.start, span.end),
    food: null,
    spaceBefore: span.start > 0,
  }));
}

export function sourceFood(foods: readonly TallyFood[], tweak: Tweak, index: number): number {
  const named = foods.findIndex((food) => food.label === tweak.replaces);
  if (named >= 0) return named;
  return foods.length ? index % foods.length : -1;
}

export function sumGrams(items: readonly { grams: number }[]): number {
  return items.reduce((total, item) => total + item.grams, 0);
}

export function keptTweaks(tweaks: readonly Tweak[], skipped: readonly string[]): Tweak[] {
  return tweaks.filter((tweak) => !skipped.includes(tweak.id));
}

function countWord(count: number): string {
  return NUMBER_WORDS[count] ?? String(count);
}

function capitalise(text: string): string {
  return text.charAt(0).toLocaleUpperCase() + text.slice(1);
}

export function winsLine(count: number): string {
  const wins = count === 1 ? 'easy win' : 'easy wins';
  return `${capitalise(countWord(count))} ${wins} from your own plate.`;
}

export function plusTheseLabel(count: number): string {
  if (count === 0) return 'on a normal day';
  if (count === 1) return 'on a normal day, plus this one';
  return `on a normal day, plus these ${countWord(count)}`;
}

type WeeksInput = {
  baseGrams: number;
  goalGrams: number;
  pace: number;
};

const ROUND_UP_WITHIN = 0.3;

export function weeksToGoal({ baseGrams, goalGrams, pace }: WeeksInput): string {
  const need = goalGrams - baseGrams;
  if (need <= 0) return 'this week';
  const weeks = need / (typicalTweakGrams * Math.max(1, pace));
  const low = Math.max(1, Math.floor(weeks));
  const high = Math.max(1, Math.ceil(weeks));
  if (high - weeks < ROUND_UP_WITHIN || low === high) {
    return `about ${high} ${high === 1 ? 'week' : 'weeks'}`;
  }
  return `about ${low}–${high} weeks`;
}
