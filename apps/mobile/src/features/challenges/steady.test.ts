import { describe, expect, it, vi } from 'vitest';
import { markKey } from './challenges.utils';
import { cupView, steadyLine } from './steady/steady.utils';

vi.mock('@fibermax/design-system', () => import('@fibermax/design-system/tokens'));
vi.mock('@/shared/meals', () => ({ logMeal: vi.fn() }));

const day = (grams: number) => ({
  index: 2,
  key: '2026-12-09',
  letter: 'W',
  name: 'Wednesday',
  date: 9,
  grams,
  hasPulses: false,
});

describe('steady cups', () => {
  it('fills a hit day and spills what went over', () => {
    const cup = cupView({ day: day(36), mark: 1, today: true, target: 30, hitBeat: 2 });
    expect(cup).toMatchObject({ hit: true, extra: 6, fill: 1.2, markBeat: 2, spillBeat: 2 });
    expect(cup.label).toBe('Wednesday: target hit');
  });

  it('shows a missed day thin and a later day empty', () => {
    expect(cupView({ day: day(12), mark: 0, today: false, target: 30, hitBeat: 1 })).toMatchObject({
      thin: true,
      extra: 0,
      markBeat: 0,
    });
    expect(
      cupView({ day: day(0), mark: null, today: false, target: 30, hitBeat: 1 }),
    ).toMatchObject({
      later: true,
      fill: 0,
      label: 'Wednesday: still to come',
    });
    expect(cupView({ day: day(12), mark: 0, today: false, target: 30, hitBeat: 1 }).label).toBe(
      'Wednesday: 12 grams',
    );
  });
});

describe('steady lines', () => {
  it('cheers the moment you cross the target and stays calm otherwise', () => {
    expect(steadyLine(24, 31, 30)).toEqual({ text: 'That’s today!', hit: true });
    expect(steadyLine(31, 36, 30).text).toBe('36 g today.');
    expect(steadyLine(10, 18, 30).text).toBe('18 g. 12 to go, no rush.');
    expect([markKey(1), markKey(0), markKey(null)]).toEqual(['hit', 'miss', 'later']);
  });
});
