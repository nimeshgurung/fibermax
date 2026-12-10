import { useMemo, useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition, ReduceMotion } from 'react-native-reanimated';
import { usePrefersReducedMotion } from '../../motion';
import { Text } from '../../primitives';
import { duration, space } from '../../tokens';
import {
  dateKey,
  dayTense,
  isSameDay,
  isSameMonth,
  monthTitle,
  monthWeeks,
  weekOf,
  weekdayInitials,
} from './calendar.utils';
import type { WeekStart } from './calendar.utils';
import { DayDisc } from './DayDisc.component';
import { MonthToggle } from './MonthToggle.component';
import { weekStripMeasure } from './week-strip.constants';

type WeekStripProps = {
  today: Date;
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  fibreByDay: Readonly<Record<string, number>>;
  goal: number;
  weekStart?: WeekStart;
  showYear?: boolean;
  defaultExpanded?: boolean;
};

const row = { flexDirection: 'row' } as const;
const cell = { flex: 1, alignItems: 'center' } as const;
const RING_ROOM = weekStripMeasure.ringGap + weekStripMeasure.ring;

function useCalendarMotion() {
  const reduceMotion = usePrefersReducedMotion();
  return useMemo(() => {
    const policy = reduceMotion ? ReduceMotion.Always : ReduceMotion.Never;
    return {
      layout: LinearTransition.duration(duration.standard).reduceMotion(policy),
      entering: FadeIn.duration(duration.standard).reduceMotion(policy),
      exiting: FadeOut.duration(duration.quick).reduceMotion(policy),
    };
  }, [reduceMotion]);
}

export function WeekStrip({
  today,
  selectedDate,
  onSelectDate,
  fibreByDay,
  goal,
  weekStart = 1,
  showYear = true,
  defaultExpanded = false,
}: WeekStripProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const motion = useCalendarMotion();
  const initials = useMemo(() => weekdayInitials(weekStart), [weekStart]);
  const weeks = expanded ? monthWeeks(selectedDate, weekStart) : [weekOf(selectedDate, weekStart)];

  return (
    <View style={{ gap: space.xs }}>
      <MonthToggle
        title={monthTitle(selectedDate, undefined, showYear)}
        expanded={expanded}
        onToggle={() => {
          setExpanded((open) => !open);
        }}
      />
      <View style={row} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {initials.map(({ weekday, initial }) => (
          <View key={weekday} style={cell}>
            <Text variant="caption1" color="textMuted">
              {initial}
            </Text>
          </View>
        ))}
      </View>
      <Animated.View
        layout={motion.layout}
        style={{ gap: space.xs, overflow: 'hidden', paddingVertical: RING_ROOM }}
      >
        {weeks.map((week) => (
          <Animated.View
            key={dateKey(week[0] ?? selectedDate)}
            entering={motion.entering}
            exiting={motion.exiting}
            layout={motion.layout}
            style={row}
          >
            {week.map((day) => (
              <View key={dateKey(day)} style={cell}>
                <DayDisc
                  date={day}
                  tense={dayTense(day, today)}
                  grams={fibreByDay[dateKey(day)]}
                  goal={goal}
                  selected={isSameDay(day, selectedDate)}
                  outsideMonth={expanded && !isSameMonth(day, selectedDate)}
                  onSelect={onSelectDate}
                />
              </View>
            ))}
          </Animated.View>
        ))}
      </Animated.View>
    </View>
  );
}
