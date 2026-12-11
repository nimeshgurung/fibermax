import fc from 'fast-check';
import { describe, expect, it, vi } from 'vitest';
import { sampleProfile } from '@/shared/profile';
import { seedPlan } from './plan.store';
import {
  dayLook,
  dayState,
  furSaturationFor,
  habitLine,
  layoutBoard,
  missingColours,
  paneStep,
  plantTileShare,
  popoverSpot,
  popsAbove,
  projection,
  scrollToReveal,
  splitItalics,
  todayIndexOf,
  tweakRungWords,
  usualGrams,
  varietyWords,
  weekLabel,
} from './plan.utils';

vi.mock('@fibermax/design-system', () => import('@fibermax/design-system/tokens'));

const WEDNESDAY = 2;

describe('the plan', () => {
  const plan = seedPlan(sampleProfile, WEDNESDAY);

  it('turns the starting tweaks into habits and adds one tweak to try this week', () => {
    expect(plan.habits.map((habit) => habit.since)).toEqual([1, 2]);
    expect(plan.week).toBe(3);
    expect(plan.tweaks).toHaveLength(1);
    expect(plan.tweaks[0]?.days.filter(Boolean)).toHaveLength(2);
    expect(usualGrams(plan)).toBe(sampleProfile.baseGrams + 9);
  });

  it('stacks the board from where you started up to the goal', () => {
    const board = layoutBoard(plan);
    expect(board.rungs.map((rung) => rung.kind)).toEqual([
      'start',
      'habit',
      'habit',
      'you',
      'ghost',
      'goal',
    ]);
    const heights = board.rungs.map((rung) => rung.y);
    expect([...heights].sort((a, b) => b - a)).toEqual(heights);
    expect(board.road.startsWith('M')).toBe(true);
  });

  it('says what the usual day becomes if this week’s tweak sticks', () => {
    expect(projection(plan)).toEqual({ lead: 'If it sticks: ', grams: 27, reached: null });
  });

  it('counts the days still needed to make a habit', () => {
    const tweak = plan.tweaks[0];
    if (!tweak) throw new Error('missing tweak');
    expect(habitLine(tweak, WEDNESDAY)).toEqual({
      strong: '3 more days',
      tail: ' this week to make it a habit',
    });
  });

  it('names the week by its Monday and Sunday', () => {
    expect(weekLabel(3, new Date(2026, 11, 10))).toBe('Week 3 · 7 to 13 December');
  });

  it('labels each rung on the board', () => {
    const ghost = layoutBoard(plan).rungs.find((rung) => rung.kind === 'ghost');
    if (!ghost) throw new Error('missing ghost');
    expect(tweakRungWords(ghost, plan.goal, plan.week)).toEqual({
      title: 'A pear instead of crisps',
      ghost: true,
      strong: '+5 g',
      rest: ' if it sticks: 27 g',
      yay: null,
    });
  });

  it('draws each day of the week from whether it was done', () => {
    expect(dayLook(1, WEDNESDAY, true, false)).toBe('done');
    expect(dayLook(WEDNESDAY, WEDNESDAY, false, false)).toBe('today');
    expect(dayLook(5, WEDNESDAY, false, false)).toBe('later');
    expect(dayLook(0, WEDNESDAY, true, true)).toBe('locked-done');
    expect(dayState(5, WEDNESDAY, false)).toBe('still to come');
    expect(dayState(0, WEDNESDAY, false)).toBe('not done');
  });

  it('describes variety and the colours still missing', () => {
    expect(varietyWords(1, 30, false).title).toBe('different plant this week');
    expect(varietyWords(31, 30, true).note).toBe(
      'That’s your variety goal. Every plant from here is a bonus.',
    );
    expect(missingColours(new Set()).title).toBe('No colours yet this week.');
    expect(missingColours(new Set(['green', 'red', 'orange', 'yellow', 'purple'])).title).toBe(
      'No grains, seeds or beans yet.',
    );
    expect(splitItalics('Feeds _Bacteroides_.')).toEqual([
      { text: 'Feeds ', italic: false },
      { text: 'Bacteroides', italic: true },
      { text: '.', italic: false },
    ]);
  });

  it('points the plant popover at the tapped tile', () => {
    const spot = popoverSpot({
      index: 5,
      columns: 4,
      cell: 80,
      gap: 6,
      inner: 350,
      inset: 4,
      rowHeight: 102,
      tileHeight: 86,
      popHeight: 150,
      roomAbove: false,
    });
    expect(spot).toEqual({ top: 198, arrowX: 130, below: true, height: 150 });
    expect(plantTileShare(false, true)).toBe(0.3);
    expect(plantTileShare(true, true)).toBe(0.34);
    expect(furSaturationFor(22, 30)).toBeCloseTo(0.9105, 3);
    expect(furSaturationFor(40, 30)).toBe(1);
  });

  it('opens the plant popover above the tile when it fits and scrolls it into view', () => {
    expect(popsAbove(598, 86, 207)).toBe(true);
    expect(popsAbove(300, 86, 207)).toBe(false);
    expect(popsAbove(300, 86, 400)).toBe(true);
    expect(scrollToReveal(379, 207)).toBe(0);
    expect(scrollToReveal(600, 207)).toBe(129);
    expect(scrollToReveal(100, 207)).toBe(-64);
  });
});

const runs = { seed: 20261211, numRuns: 400 };
const tenths = (min: number, max: number) =>
  fc.integer({ min: min * 10, max: max * 10 }).map((tenth) => tenth / 10);
const anyTweak = fc.record({
  id: fc.string({ minLength: 1, maxLength: 12 }),
  title: fc.string({ unit: 'grapheme', minLength: 1, maxLength: 40 }),
  why: fc.string({ minLength: 1, maxLength: 90 }),
  grams: tenths(1, 15),
  group: fc.constantFrom('grains', 'legumes', 'vegetables', 'fruit', 'nuts-seeds'),
  replaces: fc.constant(null),
});
const anyProfile = fc.record({
  baseGrams: tenths(0, 40),
  goalGrams: fc.integer({ min: 25, max: 40 }),
  tweaks: fc.array(anyTweak, { maxLength: 8 }),
});
const noFloatNoise = /\d\.\d{2,}/;

describe('the plan under any profile', () => {
  it('lays out a finite board whose labels never show float noise', () => {
    fc.assert(
      fc.property(anyProfile, fc.integer({ min: 0, max: 6 }), (picked, today) => {
        const seeded = seedPlan({ ...sampleProfile, ...picked }, today);
        const board = layoutBoard(seeded);
        expect(Number.isFinite(board.height)).toBe(true);
        expect(board.road).not.toMatch(/NaN|Infinity/);
        for (const rung of board.rungs) {
          expect(Number.isFinite(rung.x) && Number.isFinite(rung.y)).toBe(true);
          if (rung.kind === 'habit' || rung.kind === 'ghost') {
            const words = tweakRungWords(rung, seeded.goal, seeded.week);
            expect(`${words.strong}${words.rest}`).not.toMatch(noFloatNoise);
          }
        }
        expect(String(usualGrams(seeded))).not.toMatch(noFloatNoise);
        expect(String(projection(seeded)?.grams ?? 0)).not.toMatch(noFloatNoise);
      }),
      runs,
    );
  });

  it('keeps fur saturation and habit counts in range for any day and goal', () => {
    fc.assert(
      fc.property(
        fc.double({ min: 0, max: 200, noNaN: true }),
        fc.double({ min: 0, max: 200, noNaN: true }),
        fc.array(fc.boolean(), { minLength: 7, maxLength: 7 }),
        fc.date({ noInvalidDate: true }),
        (usual, goal, days, date) => {
          const saturation = furSaturationFor(usual, goal);
          expect(saturation).toBeGreaterThanOrEqual(0);
          expect(saturation).toBeLessThanOrEqual(1);
          const todayIndex = todayIndexOf(date);
          expect(todayIndex).toBeGreaterThanOrEqual(0);
          expect(todayIndex).toBeLessThan(7);
          const tweak = { ...seedPlan(sampleProfile, todayIndex).tweaks[0], days };
          const line = habitLine(tweak as Parameters<typeof habitLine>[0], todayIndex);
          expect(line.strong ?? '').not.toMatch(/^-|^0 /);
        },
      ),
      runs,
    );
  });
});

describe('the plan panes', () => {
  type Pane = 'progress' | 'week';
  const anyEvent = fc.oneof(
    fc.constantFrom<Pane>('progress', 'week').map((pane) => ({ tap: pane })),
    fc.constant({ tap: null }),
  );

  it('always comes to rest on the chosen pane, visible, however fast the taps come', () => {
    fc.assert(
      fc.property(fc.array(anyEvent, { maxLength: 20 }), (events) => {
        let settled: Pane = 'progress';
        let chosen: Pane = 'progress';
        let leavingTo: Pane | null = null;
        let visible = true;
        const finish = () => {
          if (!leavingTo) return;
          visible = leavingTo !== settled;
          settled = leavingTo;
          leavingTo = null;
        };
        for (const { tap } of [...events, { tap: null }]) {
          if (!tap) {
            finish();
            continue;
          }
          const step = paneStep(chosen, settled, tap, false);
          if (step === 'stay') continue;
          chosen = tap;
          leavingTo = step === 'leave' ? tap : null;
          visible = step === 'return';
        }
        expect(visible).toBe(true);
        expect(settled).toBe(chosen);
        expect(['stay', 'jump']).toContain(
          paneStep(chosen, settled, events[0]?.tap ?? chosen, true),
        );
      }),
      { seed: 20261211, numRuns: 400 },
    );
  });
});
