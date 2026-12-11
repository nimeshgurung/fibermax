import { dailyGoalGrams, tallySaidLength } from '@fibermax/api-contract';
import type { TallyFood, Tweak } from '@fibermax/api-contract';

type SaidPiece = {
  key: string;
  text: string;
  food: number | null;
  spaceBefore: boolean;
};

type Span = { start: number; end: number; food: number | null };

const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

function findWords(said: string, words: string, from: number): number {
  const needle = words.toLowerCase();
  for (let start = from; start + words.length <= said.length; start += 1) {
    if (said.slice(start, start + words.length).toLowerCase() === needle) return start;
  }
  return -1;
}

function foodSpans(said: string, foods: readonly TallyFood[]): Span[] {
  const taken: Span[] = [];
  foods.forEach((food, index) => {
    const words = food.words.trim();
    if (!words) return;
    let from = findWords(said, words, 0);
    while (from >= 0) {
      const span = { start: from, end: from + words.length, food: index };
      if (!taken.some((other) => span.start < other.end && other.start < span.end)) {
        taken.push(span);
        return;
      }
      from = findWords(said, words, from + 1);
    }
  });
  return taken.sort((a, b) => a.start - b.start);
}

export function capSaid(said: string): string {
  const spoken = said.trim();
  if (spoken.length <= tallySaidLength.max) return spoken;
  const cut = spoken.slice(0, tallySaidLength.max + 1);
  const lastGap = cut.search(/\s\S*$/);
  return (lastGap > 0 ? cut.slice(0, lastGap) : cut.slice(0, tallySaidLength.max)).trimEnd();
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

const STAGE_LETTERS = 88;
const ONLY_MARKS = /^\p{P}+$/u;

function room(piece: SaidPiece): number {
  return piece.text.length + 1;
}

function nearestFood(pieces: readonly SaidPiece[], index: number): number {
  let nearest = pieces.length;
  pieces.forEach((piece, at) => {
    if (piece.food !== null) nearest = Math.min(nearest, Math.abs(at - index));
  });
  return nearest;
}

function fitStage(pieces: SaidPiece[]): SaidPiece[] {
  let left = STAGE_LETTERS - pieces.reduce((sum, piece) => sum + room(piece), 0);
  if (left >= 0) return pieces;
  const named = pieces.some((piece) => piece.food !== null);
  const order = pieces
    .map((piece, index) => ({
      index,
      piece,
      far: named ? nearestFood(pieces, index) : pieces.length - index,
    }))
    .sort((a, b) => b.far - a.far || b.index - a.index);
  const dropped = new Set<number>();
  for (const { index, piece, far } of order) {
    if (left >= 0 || (named ? far === 0 : index === pieces.length - 1)) break;
    dropped.add(index);
    left += room(piece);
  }
  return pieces.filter((_, index) => !dropped.has(index));
}

export function splitSaid(said: string, foods: readonly TallyFood[]): SaidPiece[] {
  const spans: Span[] = [];
  let cursor = 0;
  for (const food of foodSpans(said, foods)) {
    spans.push(...wordSpans(said, cursor, food.start), food);
    cursor = food.end;
  }
  spans.push(...wordSpans(said, cursor, said.length));
  const pieces = spans.map((span) => ({
    key: `${span.start}`,
    text: said.slice(span.start, span.end),
    food: span.food,
    spaceBefore: span.start > 0 && /\s/.test(said.charAt(span.start - 1)),
  }));
  return fitStage(pieces.filter((piece) => piece.food !== null || !ONLY_MARKS.test(piece.text)));
}

export function liveWords(said: string): SaidPiece[] {
  return fitStage(
    wordSpans(said, 0, said.length).map((span) => ({
      key: `${span.start}`,
      text: said.slice(span.start, span.end),
      food: null,
      spaceBefore: span.start > 0,
    })),
  );
}

export function wordCount(said: string): number {
  return said.match(/\S+/g)?.length ?? 0;
}

export function sumGrams(items: readonly { grams: number }[]): number {
  return items.reduce((total, item) => total + item.grams, 0);
}

export function shownGrams(grams: number): number {
  return Math.round(Math.round(grams * 10) / 10);
}

export function keptTweaks(tweaks: readonly Tweak[], skipped: readonly string[]): Tweak[] {
  return tweaks.filter((tweak) => !skipped.includes(tweak.id));
}

function countWord(count: number): string {
  return NUMBER_WORDS[count] ?? String(count);
}

const NBSP = '\u00a0';

export const tallyHead = {
  above: 'Fibre you eat in a day',
  soFar: 'Fibre so far',
  below: `Max needs ${dailyGoalGrams}${NBSP}g`,
  spoken: (grams: number) =>
    `You eat about ${grams} grams of fibre a day. Max needs ${dailyGoalGrams} grams.`,
} as const;

const SAD_BELOW_SHARE = 0.2;

export function fedPose(grams: number, goal: number): 'tired' | 'idle' | 'joy' {
  if (grams >= goal) return 'joy';
  return grams / Math.max(1, goal) < SAD_BELOW_SHARE ? 'tired' : 'idle';
}

export function restPose(grams: number, goal: number): 'tired' | 'idle' {
  return fedPose(grams, goal) === 'tired' ? 'tired' : 'idle';
}

const NONE_WORDS = /\b(no|nope|nah|none|nothing|skip|never|don['’]?t|that['’]?s (all|it))\b/i;

export function soundsLikeNone(said: string): boolean {
  return NONE_WORDS.test(said);
}

export function verdictLine(grams: number, goal: number): string {
  const ate = `That’s about ${Math.round(grams)}${NBSP}g of fibre a day.`;
  return grams >= goal
    ? `${ate} Right where I like it.`
    : `${ate} I’m happiest on ${goal}${NBSP}g.`;
}

export function winsLine(count: number, grams: number): string {
  const these = count === 1 ? 'This one takes' : `These ${countWord(count)} take`;
  return `${these} you to about ${Math.round(grams)}${NBSP}g a day.`;
}
