export type WeekStart = 0 | 1;

export type DayTense = 'past' | 'today' | 'future';

const DAYS_PER_WEEK = 7;

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function isSameDay(first: Date, second: Date): boolean {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

export function isSameMonth(first: Date, second: Date): boolean {
  return first.getFullYear() === second.getFullYear() && first.getMonth() === second.getMonth();
}

const twoDigits = (value: number) => String(value).padStart(2, '0');

export function dateKey(date: Date): string {
  return `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;
}

function startOfWeek(date: Date, weekStart: WeekStart): Date {
  const back = (date.getDay() - weekStart + DAYS_PER_WEEK) % DAYS_PER_WEEK;
  return addDays(date, -back);
}

export function weekOf(date: Date, weekStart: WeekStart): Date[] {
  const first = startOfWeek(date, weekStart);
  return Array.from({ length: DAYS_PER_WEEK }, (_, index) => addDays(first, index));
}

export function monthWeeks(date: Date, weekStart: WeekStart): Date[][] {
  const firstOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
  const lastOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  const weeks: Date[][] = [];
  for (
    let weekStartDay = startOfWeek(firstOfMonth, weekStart);
    weekStartDay <= lastOfMonth;
    weekStartDay = addDays(weekStartDay, DAYS_PER_WEEK)
  ) {
    weeks.push(weekOf(weekStartDay, weekStart));
  }
  return weeks;
}

export function dayTense(date: Date, today: Date): DayTense {
  if (isSameDay(date, today)) return 'today';
  return startOfDay(date) < startOfDay(today) ? 'past' : 'future';
}

type WeekdayInitial = { weekday: number; initial: string };

export function weekdayInitials(weekStart: WeekStart, locale?: string): WeekdayInitial[] {
  const format = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
  const knownSunday = new Date(2023, 0, 1);
  return Array.from({ length: DAYS_PER_WEEK }, (_, index) => {
    const day = addDays(knownSunday, index + weekStart);
    return { weekday: day.getDay(), initial: format.format(day) };
  });
}

export function monthTitle(date: Date, locale?: string, withYear = true): string {
  const year = withYear ? 'numeric' : undefined;
  return new Intl.DateTimeFormat(locale, { month: 'long', year }).format(date);
}

type DayLabelInput = {
  date: Date;
  tense: DayTense;
  amount: string | undefined;
  locale?: string;
};

export function dayLabel({ date, tense, amount, locale }: DayLabelInput): string {
  const name = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
  if (tense === 'future') return `${name}, not yet`;
  const prefix = tense === 'today' ? `Today, ${name}` : name;
  return amount === undefined ? `${prefix}, nothing logged` : `${prefix}, ${amount}`;
}
