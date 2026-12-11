import type { Tweak } from '@fibermax/api-contract';
import type { PlantColour } from '@fibermax/design-system';
import {
  askFallback,
  askOrder,
  colourOrder,
  foodColours,
  numberWords,
  swaps,
} from './ask-max.data';
import type { AskKind, Swap } from './ask-max.data';

export type AskWeek = { colours: ReadonlySet<PlantColour>; plants: ReadonlySet<string> };

export type AskPlan = {
  taken: ReadonlySet<string>;
  active: readonly Swap[];
  days: Readonly<Record<string, number>>;
  pace: number;
  goalMet: boolean;
};

export type AskCard =
  | {
      type: 'suggest';
      list: readonly Swap[];
      index: number;
      tag: string;
      head?: string;
      note?: string;
    }
  | { type: 'limit'; tag: string }
  | { type: 'swap'; old: Swap; next: Swap; head: string }
  | { type: 'variety' }
  | { type: 'gut' }
  | { type: 'hold' };

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const countWord = (count: number) => numberWords[count] ?? String(count);

export function weekOf(labels: readonly string[]): AskWeek {
  const colours = new Set<PlantColour>();
  labels.forEach((label) => {
    const colour = foodColours[label];
    if (colour) colours.add(colour);
  });
  return { colours, plants: new Set(labels) };
}

export const colourName = (colour: PlantColour) =>
  colour === 'brown' ? 'grains, seeds or beans' : colour;

const ateThisWeek = (swap: Swap, week: AskWeek) =>
  swap.match.some((label) => week.plants.has(label));

const saysColour = (swap: Swap) =>
  /colou?r/i.test(swap.why) || new RegExp(`\\b${swap.colour}\\b`, 'i').test(swap.why);

const isFull = (plan: AskPlan) => plan.active.length >= plan.pace;
const latest = (plan: AskPlan) => plan.active.at(-1);
const open = (plan: AskPlan) =>
  swaps.filter((swap) => !plan.taken.has(swap.id) && !plan.active.includes(swap));

export function ranked(plan: AskPlan, week: AskWeek, gentle = false): Swap[] {
  const rows = open(plan).map((swap) => ({
    swap,
    fresh: Number(!week.colours.has(swap.colour)),
    unseen: Number(!ateThisWeek(swap, week)),
  }));
  rows.sort(
    (first, second) =>
      (plan.goalMet ? second.unseen - first.unseen : 0) ||
      second.fresh - first.fresh ||
      (gentle ? first.swap.grams - second.swap.grams : second.swap.grams - first.swap.grams),
  );
  return rows.map((row) => row.swap);
}

export function fitText(swap: Swap, week: AskWeek): string {
  if (!week.colours.has(swap.colour) && !saysColour(swap)) {
    return swap.colour === 'brown'
      ? 'You haven’t had any grains, seeds or beans this week.'
      : `You haven’t had anything ${swap.colour} this week.`;
  }
  if (!ateThisWeek(swap, week))
    return 'A plant you haven’t had this week, so a new crowd for your gut.';
  return `An easy add to the ${swap.usual} you already have.`;
}

export function swapFit(next: Swap, old: Swap, week: AskWeek): string {
  const grams =
    next.grams === old.grams
      ? `The same ${next.grams} g.`
      : `${next.grams < old.grams ? 'A bit less' : 'A bit more'}: ${next.grams} g instead of ${old.grams} g.`;
  const fresh = week.colours.has(next.colour) || saysColour(next);
  return fresh
    ? grams
    : `${grams} And it’s ${colourName(next.colour)}, which you haven’t had this week.`;
}

export function daysSoFar(days: number): string {
  if (!days) return 'Starts today';
  return `${capital(countWord(days))} day${days > 1 ? 's' : ''} so far`;
}

export function limitHead(pace: number): string {
  return pace === 1
    ? 'You’ve got your tweak for this week.'
    : `You’ve got your ${countWord(pace)} for this week.`;
}

function suggestCard(
  plan: AskPlan,
  list: readonly Swap[],
  extra: Partial<Extract<AskCard, { type: 'suggest' }>> = {},
): AskCard {
  const tag = extra.tag ?? 'Suggestion';
  if (isFull(plan)) return { type: 'limit', tag: extra.tag ?? 'This week' };
  return { type: 'suggest', list, index: 0, ...extra, tag };
}

export function swapCard(plan: AskPlan, week: AskWeek, head?: string): AskCard {
  const old = latest(plan);
  if (!old)
    return suggestCard(plan, ranked(plan, week), {
      tag: 'Swap',
      head: 'Nothing to swap yet. Try this one?',
    });
  const pool = open(plan).sort(
    (first, second) =>
      Math.abs(first.grams - old.grams) - Math.abs(second.grams - old.grams) ||
      Number(!week.colours.has(second.colour)) - Number(!week.colours.has(first.colour)),
  );
  const next = pool[0];
  if (!next) return { type: 'suggest', list: [], index: 0, tag: 'Swap' };
  return { type: 'swap', old, next, head: head ?? 'Fair enough. Try this instead?' };
}

export function varietyPicks(plan: AskPlan, week: AskWeek) {
  const missing = colourOrder.filter((colour) => !week.colours.has(colour.id));
  const pool = open(plan).sort((first, second) => second.grams - first.grams);
  const picks: Swap[] = [];
  const take = (test: (swap: Swap) => boolean) => {
    const found = pool.find((swap) => !picks.includes(swap) && test(swap));
    if (found && picks.length < 2) picks.push(found);
  };
  missing.forEach((colour) => {
    take((swap) => swap.colour === colour.id);
  });
  pool.forEach(() => {
    take((swap) => !week.colours.has(swap.colour) || !ateThisWeek(swap, week));
  });
  pool.forEach(() => {
    take(() => true);
  });
  return { missing, picks, swapping: isFull(plan) ? latest(plan) : undefined };
}

export function varietyHead(missing: number): string {
  if (!missing) return 'Every colour this week. Show-off.';
  return `${capital(countWord(missing))} colour${missing > 1 ? 's' : ''} to go this week`;
}

export function varietySub(names: readonly string[]): string {
  if (!names.length)
    return 'Different colours feed different microbes. Here are two new plants anyway.';
  const list =
    names.length > 1 ? `${names.slice(0, -1).join(', ')} or ${names.at(-1) ?? ''}` : names[0];
  return `No ${list ?? ''} yet. Different colours feed different microbes.`;
}

export function rowMeta(swap: Swap, week: AskWeek): string {
  const fresh = !week.colours.has(swap.colour);
  return `+${swap.grams} g${fresh ? `, ${colourName(swap.colour)}` : ', new this week'}`;
}

export function swapNote(pace: number, old: Swap): string {
  return `You’ve got your ${pace === 1 ? 'tweak' : countWord(pace)} for this week, so these swap with the ${old.nick} one.`;
}

export function questionFor(kind: AskKind, plan: AskPlan): string {
  if (kind === 'swap') {
    const old = latest(plan);
    return old ? `I don’t fancy the ${old.nick} one. Swap it?` : 'Can I swap one of my tweaks?';
  }
  return {
    suggest: 'Can you suggest a new one?',
    variety: 'How do I get more variety?',
    ready: 'Am I ready for another tweak?',
  }[kind];
}

export function answerFor(kind: AskKind, plan: AskPlan, week: AskWeek): AskCard {
  if (kind === 'suggest') return suggestCard(plan, ranked(plan, week));
  if (kind === 'swap') return swapCard(plan, week);
  if (kind === 'variety') return { type: 'variety' };
  return isFull(plan) ? { type: 'limit', tag: 'This week' } : { type: 'gut' };
}

export function gutAnswer(bloat: 'none' | 'a bit' | 'lots', plan: AskPlan, week: AskWeek): AskCard {
  if (bloat === 'lots') return { type: 'hold' };
  const gentle = bloat === 'a bit';
  return suggestCard(plan, ranked(plan, week, gentle), {
    tag: 'Gut check',
    head: gentle ? 'Let’s keep it gentle, then.' : 'Your gut’s coping. Ready when you are.',
    note: gentle ? 'A small one, so your gut can keep up.' : undefined,
  });
}

type SuggestCard = Extract<AskCard, { type: 'suggest' }>;

export function suggestionAt(card: SuggestCard): Swap | undefined {
  return card.list[card.index % Math.max(1, card.list.length)];
}

export function suggestHead(card: SuggestCard): string {
  return card.head ?? (card.index ? 'Or how about this?' : 'Here’s one for you');
}

export function coloursLabel(had: readonly string[], missing: readonly string[]): string {
  return `Colours this week: ${had.join(', ') || 'none'}. Missing: ${missing.join(', ') || 'none'}.`;
}

export function kindFor(tab: string, asked: number): AskKind {
  const order = askOrder[tab] ?? askFallback;
  return order[asked % order.length] ?? 'suggest';
}

export function withTweak(tweaks: readonly Tweak[], tweak: Tweak): Tweak[] {
  if (tweaks.some((entry) => entry.id === tweak.id)) return [...tweaks];
  return [...tweaks, tweak];
}

export function swappedTweaks(tweaks: readonly Tweak[], oldId: string, next: Tweak): Tweak[] {
  if (tweaks.some((entry) => entry.id === next.id)) return [...tweaks];
  return tweaks.map((tweak) => (tweak.id === oldId ? next : tweak));
}

export function activated(
  state: { active: readonly string[]; declined: readonly string[] },
  id: string,
  replaced?: string,
) {
  const active = [...state.active.filter((entry) => entry !== replaced && entry !== id), id];
  const declined =
    replaced && !state.declined.includes(replaced) ? [...state.declined, replaced] : state.declined;
  return { active, declined };
}
