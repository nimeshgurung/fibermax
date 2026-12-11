const DAYS_PER_WEEK = 7;
const MONDAY_FIRST = 6;

export const weekdayLetters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;

export const earlierWeekGrams = [22, 14, 27, 9, 18, 30, 12] as const;

export type CalendarCell = {
  date: Date;
  kind: 'week' | 'before' | 'after';
  outside: boolean;
  column: number;
};

function startOfWeek(date: Date): Date {
  const back = (date.getDay() + MONDAY_FIRST) % DAYS_PER_WEEK;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - back);
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function monthGrid(today: Date): { rows: CalendarCell[][]; weekRow: number } {
  const firstOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const first = startOfWeek(firstOfMonth);
  const lead = (firstOfMonth.getDay() + MONDAY_FIRST) % DAYS_PER_WEEK;
  const days = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const week = startOfWeek(today).getTime();
  const rows = Array.from({ length: Math.ceil((lead + days) / DAYS_PER_WEEK) }, (_, row) =>
    Array.from({ length: DAYS_PER_WEEK }, (_, column): CalendarCell => {
      const date = addDays(first, row * DAYS_PER_WEEK + column);
      const start = startOfWeek(date).getTime();
      return {
        date,
        column,
        outside: date.getMonth() !== today.getMonth(),
        kind: start === week ? 'week' : start < week ? 'before' : 'after',
      };
    }),
  );
  const weekRow = rows.findIndex((cells) => cells[0]?.kind === 'week');
  return { rows, weekRow: Math.max(0, weekRow) };
}

export function monthName(date: Date): string {
  return date.toLocaleDateString('en-GB', { month: 'long' });
}

export function sameDay(first: Date, second: Date): boolean {
  return first.toDateString() === second.toDateString();
}
