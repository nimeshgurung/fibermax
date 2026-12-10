import { describe, expect, it } from 'vitest';
import { createTheme } from '../../theme/create-theme.utils';
import { contrastRatio, dayDiscColors } from '../../tokens';
import { dayDiscLook } from './day-disc.utils';
import type { DayDiscState } from './day-disc.utils';

const theme = createTheme('tidePool', 0.5);

const state = (overrides: Partial<DayDiscState>): DayDiscState => ({
  date: new Date(2026, 11, 8),
  tense: 'past',
  grams: 15,
  goal: 30,
  selected: false,
  outsideMonth: false,
  ...overrides,
});

describe('day disc look', () => {
  it('colours a past day by its share of the goal with readable numbers', () => {
    const look = dayDiscLook(theme, state({}));
    const expected = dayDiscColors(theme.palette, 0.5, 'light').fill;
    expect(look.fill).toBe(expected);
    expect(contrastRatio(theme.color[look.numberRole], expected)).toBeGreaterThan(3);
    expect(look.dashedBorder).toBe(0);
  });

  it('leaves future days empty with a dashed edge', () => {
    const look = dayDiscLook(theme, state({ tense: 'future', grams: undefined }));
    expect(look.fill).toBeUndefined();
    expect(look.numberRole).toBe('textMuted');
    expect(look.dashedBorder).toBeGreaterThan(0);
    expect(look.label.endsWith('not yet')).toBe(true);
  });

  it('rings the selected day and dots today', () => {
    const look = dayDiscLook(theme, state({ tense: 'today', selected: true }));
    expect(look.ring).toHaveLength(2);
    expect(look.todayDot).toBe(theme.color.primaryStrong);
    expect(dayDiscLook(theme, state({})).todayDot).toBe('transparent');
  });

  it('fades days from other months', () => {
    expect(dayDiscLook(theme, state({ outsideMonth: true })).opacity).toBeLessThan(1);
  });
});
