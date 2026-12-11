import { useMemo } from 'react';
import { useChallenges } from '../challenges.store';
import type { DayMark, DaysRow } from '../challenges.types';
import { friendDays, sortDaysRows } from '../challenges.utils';
import type { ChallengeWeek } from '../week.utils';
import { youKind } from '../challenges.data';

export function useSteadyDays(week: ChallengeWeek) {
  const joined = useChallenges().joined.steady;
  return useMemo(() => {
    const mine = week.days.map((day): DayMark => {
      if (day.index > week.today) return null;
      return day.grams >= week.target ? 1 : 0;
    });
    const rows: DaysRow[] = friendDays(week.today);
    if (joined) rows.push({ name: 'You', kind: youKind, days: mine, me: true });
    return { mine, rows: sortDaysRows(rows) };
  }, [joined, week.days, week.target, week.today]);
}
