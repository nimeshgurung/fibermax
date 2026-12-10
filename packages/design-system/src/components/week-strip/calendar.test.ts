import { describe, expect, it } from 'vitest';
import {
  addDays,
  dateKey,
  dayLabel,
  dayTense,
  isSameMonth,
  monthTitle,
  monthWeeks,
  startOfWeek,
  weekOf,
  weekdayInitials,
} from './calendar.utils';

const wednesday = new Date(2026, 11, 9, 15, 30);

describe('calendar keys and days', () => {
  it('keys a day by its local date', () => {
    expect(dateKey(wednesday)).toBe('2026-12-09');
    expect(dateKey(new Date(2027, 0, 1))).toBe('2027-01-01');
  });

  it('adds days across a month end at midnight', () => {
    const next = addDays(new Date(2026, 11, 31, 18), 1);
    expect(dateKey(next)).toBe('2027-01-01');
    expect(next.getHours()).toBe(0);
  });

  it('tells past, today and future apart regardless of the time of day', () => {
    expect(dayTense(new Date(2026, 11, 9, 1), wednesday)).toBe('today');
    expect(dayTense(new Date(2026, 11, 8, 23), wednesday)).toBe('past');
    expect(dayTense(new Date(2026, 11, 10), wednesday)).toBe('future');
  });
});

describe('weeks', () => {
  it('starts weeks on Monday or Sunday', () => {
    expect(dateKey(startOfWeek(wednesday, 1))).toBe('2026-12-07');
    expect(dateKey(startOfWeek(wednesday, 0))).toBe('2026-12-06');
    expect(dateKey(startOfWeek(new Date(2026, 11, 13), 1))).toBe('2026-12-07');
  });

  it('lists the seven days of the week', () => {
    const days = weekOf(wednesday, 1).map(dateKey);
    expect(days).toHaveLength(7);
    expect(days[0]).toBe('2026-12-07');
    expect(days[6]).toBe('2026-12-13');
  });

  it('covers the whole month in full weeks', () => {
    const weeks = monthWeeks(wednesday, 1);
    expect(weeks).toHaveLength(5);
    expect(dateKey(weeks[0]?.[0] ?? wednesday)).toBe('2026-11-30');
    expect(dateKey(weeks[4]?.[6] ?? wednesday)).toBe('2027-01-03');
    expect(weeks.flat().filter((day) => isSameMonth(day, wednesday))).toHaveLength(31);
  });

  it('needs six rows for a month that starts late in the week', () => {
    expect(monthWeeks(new Date(2026, 7, 15), 1)).toHaveLength(6);
  });
});

describe('labels', () => {
  it('names the weekdays from the chosen start', () => {
    const monday = weekdayInitials(1, 'en-GB');
    expect(monday.map((day) => day.initial)).toEqual(['M', 'T', 'W', 'T', 'F', 'S', 'S']);
    expect(monday.map((day) => day.weekday)).toEqual([1, 2, 3, 4, 5, 6, 0]);
    expect(weekdayInitials(0, 'en-GB')[0]).toEqual({ weekday: 0, initial: 'S' });
  });

  it('titles the month', () => {
    expect(monthTitle(wednesday, 'en-GB')).toBe('December 2026');
  });

  it('reads each day with its fibre', () => {
    const date = new Date(2026, 11, 8);
    expect(dayLabel({ date, tense: 'past', amount: '22 grams', locale: 'en-GB' })).toBe(
      'Tuesday 8 December, 22 grams',
    );
    expect(dayLabel({ date: wednesday, tense: 'today', amount: undefined, locale: 'en-GB' })).toBe(
      'Today, Wednesday 9 December, nothing logged',
    );
    expect(dayLabel({ date, tense: 'future', amount: undefined, locale: 'en-GB' })).toBe(
      'Tuesday 8 December, not yet',
    );
  });
});
