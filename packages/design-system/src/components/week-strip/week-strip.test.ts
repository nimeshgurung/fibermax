import { describe, expect, it } from 'vitest';
import { dateKey, dayTense, monthWeeks, weekOf } from '.';

const wednesday = new Date(2026, 11, 9, 15, 30);

describe('week strip', () => {
  it('lays out the week around a day from a Monday or Sunday start', () => {
    expect(weekOf(wednesday, 1).map(dateKey)).toEqual([
      '2026-12-07',
      '2026-12-08',
      '2026-12-09',
      '2026-12-10',
      '2026-12-11',
      '2026-12-12',
      '2026-12-13',
    ]);
    expect(dateKey(weekOf(wednesday, 0)[0] ?? wednesday)).toBe('2026-12-06');
    expect(weekOf(new Date(2026, 11, 13), 1).map(dateKey)).toEqual(
      weekOf(wednesday, 1).map(dateKey),
    );
  });

  it('covers a month in full weeks that cross into the next year', () => {
    const weeks = monthWeeks(wednesday, 1);
    const days = weeks.flat().map(dateKey);
    expect(weeks.every((week) => week.length === 7)).toBe(true);
    expect([days[0], days.at(-1)]).toEqual(['2026-11-30', '2027-01-03']);
    expect(days.filter((key) => key.startsWith('2026-12'))).toHaveLength(31);
    expect(monthWeeks(new Date(2026, 7, 15), 1)).toHaveLength(6);
  });

  it('tells past, today and future apart whatever the time of day', () => {
    const days = [new Date(2026, 11, 8, 23), new Date(2026, 11, 9, 1), new Date(2026, 11, 10)];
    expect(days.map((day) => dayTense(day, wednesday))).toEqual(['past', 'today', 'future']);
  });
});
