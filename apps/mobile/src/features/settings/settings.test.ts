import { describe, expect, it } from 'vitest';
import { jumpedBase, paceHint } from './settings.utils';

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
});
