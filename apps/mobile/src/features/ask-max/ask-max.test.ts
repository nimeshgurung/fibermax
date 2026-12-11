import type { Tweak } from '@fibermax/api-contract';
import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { swaps } from './ask-max.data';
import { nextBalancedFit } from './balanced-width.utils';
import {
  activated,
  answerFor,
  daysSoFar,
  fitText,
  gutAnswer,
  kindFor,
  questionFor,
  ranked,
  suggestionAt,
  swapCard,
  swapFit,
  swappedTweaks,
  varietyHead,
  varietyPicks,
  varietySub,
  weekOf,
  withTweak,
} from './ask-max.utils';
import type { AskPlan } from './ask-max.utils';

const byId = (id: string) => {
  const found = swaps.find((swap) => swap.id === id);
  if (!found) throw new Error(id);
  return found;
};

const plan = (change: Partial<AskPlan> = {}): AskPlan => ({
  taken: new Set(['flax', 'beans']),
  active: [],
  days: {},
  pace: 2,
  goalMet: false,
  ...change,
});

const week = weekOf(['Oats', 'Wholemeal toast', 'Pear', 'Banana']);

describe('ask max', () => {
  it('suggests the biggest swap in a colour missing this week', () => {
    const list = ranked(plan(), week);
    expect(list[0]?.id).toBe('lentils');
    expect(list.some((swap) => swap.id === 'flax')).toBe(false);
    expect(fitText(byId('lentils'), week)).toBe('You haven’t had anything orange this week.');
    expect(ranked(plan(), week, true).at(-1)?.grams).toBeGreaterThanOrEqual(
      ranked(plan(), week, true)[0]?.grams ?? 0,
    );
  });

  it('turns to a full week once the pace is met', () => {
    const full = plan({ active: [byId('pear'), byId('kiwi')] });
    expect(answerFor('suggest', full, week)).toEqual({ type: 'limit', tag: 'This week' });
    expect(answerFor('ready', full, week).type).toBe('limit');
    expect(answerFor('ready', plan(), week).type).toBe('gut');
    expect(questionFor('swap', full)).toBe('I don’t fancy the kiwi one. Swap it?');
    expect(questionFor('swap', plan())).toBe('Can I swap one of my tweaks?');
    expect([0, 1, 2].map(daysSoFar)).toEqual(['Starts today', 'One day so far', 'Two days so far']);
  });

  it('swaps for the closest amount and says how it differs', () => {
    const card = answerFor('swap', plan({ active: [byId('pear')] }), week);
    expect(card.type).toBe('swap');
    if (card.type !== 'swap') return;
    expect(card.next.id).toBe('chia');
    expect(swapFit(byId('lentils'), byId('pear'), week)).toBe(
      'A bit more: 8 g instead of 5 g. And it’s orange, which you haven’t had this week.',
    );
    expect(swapFit(byId('cabbage'), byId('pear'), week)).toBe('A bit less: 2 g instead of 5 g.');
  });

  it('counts the colours still to go and picks two plants for them', () => {
    const { missing, picks } = varietyPicks(plan(), week);
    expect(missing.map((colour) => colour.id)).toEqual(['red', 'orange', 'purple']);
    expect(picks.map((swap) => swap.id)).toEqual(['lentils', 'berries']);
    expect(varietyHead(3)).toBe('Three colours to go this week');
    expect(varietyHead(0)).toBe('Every colour this week. Show-off.');
    expect(varietySub(['red', 'orange', 'purple'])).toBe(
      'No red, orange or purple yet. Different colours feed different microbes.',
    );
  });

  it('paces the next tweak by how the gut is coping', () => {
    expect(gutAnswer('lots', plan(), week)).toEqual({ type: 'hold' });
    const gentle = gutAnswer('a bit', plan(), week);
    expect(gentle.type === 'suggest' && gentle.head).toBe('Let’s keep it gentle, then.');
  });

  it('cycles the question asked on each tab', () => {
    expect([0, 1, 2].map((count) => kindFor('today', count))).toEqual([
      'suggest',
      'variety',
      'suggest',
    ]);
    expect(kindFor('plan', 0)).toBe('ready');
    expect(kindFor('elsewhere', 1)).toBe('swap');
  });

  it('leaves a one-line heading alone and narrows a wrapped one until it would add a line', () => {
    expect(nextBalancedFit({ text: 'Here is one', settled: false }, [220])).toEqual({
      text: 'Here is one',
      lines: 1,
      settled: true,
    });
    const first = nextBalancedFit({ text: 'Two lines', settled: false }, [300, 120]);
    expect(first).toMatchObject({ lines: 2, tried: 299, settled: false });
    const second = nextBalancedFit(first, [240, 200]);
    expect(second).toMatchObject({ kept: 299, tried: 239, settled: false });
    expect(nextBalancedFit(second, [150, 150, 40])).toMatchObject({ tried: 299, settled: true });
  });
});

describe('ask max under any plan', () => {
  const ids = swaps.map((swap) => swap.id);
  const anyPlan = fc.record({
    taken: fc.subarray(ids).map((picked) => new Set(picked)),
    active: fc.subarray([...swaps], { maxLength: 4 }),
    days: fc.constant({}),
    pace: fc.integer({ min: 1, max: 3 }),
    goalMet: fc.boolean(),
  });
  const anyWeek = fc
    .array(fc.oneof(fc.constantFrom('Oats', 'Pear', 'pear', 'Kiwi', 'Lentils'), fc.string()), {
      maxLength: 12,
    })
    .map(weekOf);

  it('only ever offers swaps that are still open, each once', () => {
    fc.assert(
      fc.property(anyPlan, anyWeek, fc.boolean(), (picked, seen, gentle) => {
        const list = ranked(picked, seen, gentle);
        expect(new Set(list).size).toBe(list.length);
        for (const swap of list) {
          expect(picked.taken.has(swap.id)).toBe(false);
          expect(picked.active).not.toContain(swap);
        }
        const { picks } = varietyPicks(picked, seen);
        expect(picks.length).toBeLessThanOrEqual(2);
        expect(new Set(picks).size).toBe(picks.length);
        const card = swapCard(picked, seen);
        if (card.type === 'swap') expect(picked.active).not.toContain(card.next);
        for (const kind of ['suggest', 'swap', 'variety', 'ready'] as const) {
          const answer = answerFor(kind, picked, seen);
          if (answer.type === 'suggest') expect(() => suggestionAt(answer)).not.toThrow();
          expect(questionFor(kind, picked).length).toBeGreaterThan(0);
        }
      }),
      { seed: 20261211, numRuns: 400 },
    );
  });
});

describe('ask max taps', () => {
  const tweakOf = (id: string): Tweak => ({
    id,
    title: id,
    why: id,
    grams: 2,
    group: 'legumes',
    replaces: null,
  });
  const anyTap = fc.record({
    id: fc.constantFrom('pear', 'lentils', 'kiwi', 'flax'),
    replaced: fc.option(fc.constantFrom('pear', 'beans', 'flax'), { nil: undefined }),
  });

  it('keeps one tweak and one active entry per swap however often it is tapped', () => {
    fc.assert(
      fc.property(fc.array(anyTap, { maxLength: 12 }), (taps) => {
        let tweaks = [tweakOf('flax'), tweakOf('beans')];
        let state = { active: ['pear'] as readonly string[], declined: [] as readonly string[] };
        for (const tap of taps) {
          tweaks = tap.replaced
            ? swappedTweaks(tweaks, tap.replaced, tweakOf(tap.id))
            : withTweak(tweaks, tweakOf(tap.id));
          state = activated(state, tap.id, tap.replaced);
        }
        const ids = tweaks.map((tweak) => tweak.id);
        expect(new Set(ids).size).toBe(ids.length);
        expect(new Set(state.active).size).toBe(state.active.length);
        expect(new Set(state.declined).size).toBe(state.declined.length);
      }),
      { seed: 20261211, numRuns: 400 },
    );
  });
});
