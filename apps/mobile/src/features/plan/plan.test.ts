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
  plantTileShare,
  popoverSpot,
  popsAbove,
  projection,
  scrollToReveal,
  splitItalics,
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
