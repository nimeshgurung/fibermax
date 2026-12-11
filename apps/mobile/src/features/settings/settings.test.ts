import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { jumpedBase, paceHint, usualDayGrams } from './settings.utils';

describe('settings', () => {
  it('estimates the weeks to the goal at the chosen pace', () => {
    expect(paceHint(22, 30, 2)).toEqual({
      lead: 'Your usual day is about 22 g. At this pace, roughly ',
      bold: '1 week',
      tail: ' to 30 g, if each tweak sticks.',
    });
    expect(paceHint(13, 30, 1).bold).toBe('4 weeks');
    expect(paceHint(31, 30, 3).lead).toBe(
      'Your usual day already reaches 30 g. New tweaks are for variety now.',
    );
  });

  it('jumps the usual day forward to at least the goal', () => {
    expect(jumpedBase(21, 30)).toBeGreaterThanOrEqual(30);
    expect(jumpedBase(35, 30)).toBe(35);
  });

  it('words the pace hint without float noise for any usual day', () => {
    const tenth = fc.integer({ min: 0, max: 150 }).map((value) => value / 10);
    const tweak = tenth.map((grams) => ({
      id: 'tweak',
      title: 'Tweak',
      why: 'Because.',
      grams,
      group: 'fruit' as const,
      replaces: null,
    }));
    fc.assert(
      fc.property(
        tenth,
        fc.array(tweak, { maxLength: 8 }),
        fc.integer({ min: 25, max: 40 }),
        fc.constantFrom(1, 2, 3),
        (base, tweaks, goal, pace) => {
          const usual = usualDayGrams(base, tweaks);
          const hint = paceHint(usual, goal, pace);
          expect(`${hint.lead}${hint.bold}${hint.tail}`).not.toMatch(/\d\.\d{2,}|NaN|Infinity/);
          expect(jumpedBase(usual, goal)).toBeGreaterThanOrEqual(Math.min(usual, goal));
        },
      ),
      { seed: 20261211, numRuns: 400 },
    );
  });
});
