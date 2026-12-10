import { Pressable, Text, dateKey, fixedColors, withAlpha } from '@fibermax/design-system';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import {
  earlierWeekGrams,
  monthGrid,
  monthName,
  sameDay,
  weekdayLetters,
} from './today-calendar.utils';
import type { CalendarCell } from './today-calendar.utils';
import { sceneLayout } from './today-scene.utils';
import { useSceneInk } from './useSceneInk.hook';
import type { SceneInk } from './useSceneInk.hook';

type TodayCalendarProps = {
  today: Date;
  selected: Date;
  onSelect: (date: Date) => void;
  fibreByDay: Readonly<Record<string, number>>;
  goal: number;
  sheetTop: SharedValue<number>;
  open: boolean;
  opening: SharedValue<number>;
  onToggle: () => void;
};

const TITLE = 32;
const LETTERS = 24;
const HEAD = TITLE + LETTERS;
const ROW = 52;
const DISC = 34;
const RING_GAP = 2.5;
const RING = 5;
const DASH = 2;
const DASH_ALPHA = 0.35;
const EARLIER_ALPHA = 0.8;
const OUTSIDE_ALPHA = 0.45;
const CHEVRON = 8;
const CHEVRON_STROKE = 2.2;
const CHEVRON_LIFT = 4;
const CHEVRON_TURN = 180;

type DayProps = {
  cell: CalendarCell;
  ink: SceneInk;
  today: Date;
  selected: Date;
  grams: number;
  goal: number;
  onSelect: (date: Date) => void;
};

function earlierLook(cell: CalendarCell, ink: SceneInk, goal: number) {
  const shown = earlierWeekGrams[cell.column] ?? 0;
  return {
    style: {
      backgroundColor: ink.dayFill(shown, goal),
      opacity: cell.outside ? OUTSIDE_ALPHA : EARLIER_ALPHA,
    },
    text: fixedColors.white,
    grams: shown,
  };
}

function futureLook(cell: CalendarCell, ink: SceneInk) {
  return {
    style: {
      borderWidth: DASH,
      borderStyle: 'dashed' as const,
      borderColor: withAlpha(ink.mute, DASH_ALPHA),
      opacity: cell.outside ? OUTSIDE_ALPHA : 1,
    },
    text: ink.mute,
    grams: 0,
  };
}

function discLook(
  cell: CalendarCell,
  future: boolean,
  ink: SceneInk,
  day: { grams: number; goal: number },
) {
  if (cell.kind === 'before') return earlierLook(cell, ink, day.goal);
  if (future) return futureLook(cell, ink);
  return {
    style: { backgroundColor: ink.dayFill(day.grams, day.goal) },
    text: fixedColors.white,
    grams: day.grams,
  };
}

function isFuture(cell: CalendarCell, today: Date) {
  if (cell.kind === 'after') return true;
  return cell.kind === 'week' && cell.date > today && !sameDay(cell.date, today);
}

function chosenRing(chosen: boolean, ink: SceneInk) {
  if (!chosen) return [];
  return [
    { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: RING_GAP, color: fixedColors.white },
    { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: RING, color: ink.ink },
  ];
}

function dayLabel(date: Date, future: boolean, grams: number) {
  if (future) {
    return `${date.getDate()} ${date.toLocaleDateString('en-GB', { month: 'long' })}, not yet`;
  }
  return `${date.toLocaleDateString('en-GB', { weekday: 'long' })}, ${grams} grams`;
}

function Day({ cell, ink, today, selected, grams, goal, onSelect }: DayProps) {
  const { date } = cell;
  const future = isFuture(cell, today);
  const live = cell.kind === 'week' && !future;
  const look = discLook(cell, future, ink, { grams, goal });
  const ring = chosenRing(live && sameDay(date, selected), ink);
  return (
    <Pressable
      feedback="none"
      disabled={!live}
      accessibilityLabel={dayLabel(date, future, look.grams)}
      onPress={() => {
        onSelect(date);
      }}
      style={styles.cell}
    >
      <View style={[styles.disc, look.style, { boxShadow: ring }]}>
        <Text variant="dayNumber" ink={look.text}>
          {String(date.getDate())}
        </Text>
      </View>
    </Pressable>
  );
}

type MonthRowProps = {
  cells: CalendarCell[];
  hidden: boolean;
  day: Omit<DayProps, 'cell' | 'grams'>;
  fibreByDay: Readonly<Record<string, number>>;
};

function MonthRow({ cells, hidden, day, fibreByDay }: MonthRowProps) {
  return (
    <View
      accessibilityElementsHidden={hidden}
      importantForAccessibility={hidden ? 'no-hide-descendants' : 'auto'}
      style={styles.row}
    >
      {cells.map((cell) => (
        <Day
          key={dateKey(cell.date)}
          {...day}
          cell={cell}
          grams={fibreByDay[dateKey(cell.date)] ?? 0}
        />
      ))}
    </View>
  );
}

function Chevron({ open, ink }: { open: boolean; ink: string }) {
  return (
    <Animated.View
      style={[
        styles.chevron,
        {
          borderColor: ink,
          marginTop: open ? CHEVRON_LIFT : -CHEVRON_LIFT,
          transform: [{ rotate: `${45 + (open ? CHEVRON_TURN : 0)}deg` }],
          transitionProperty: ['transform', 'marginTop'],
          transitionDuration: 250,
        },
      ]}
    />
  );
}

export function TodayCalendar(props: TodayCalendarProps) {
  const { today, selected, onSelect, fibreByDay, goal, sheetTop, open, opening, onToggle } = props;
  const ink = useSceneInk();
  const { width } = useWindowDimensions();
  const { rows, weekRow } = monthGrid(today);
  const extraRows = rows.length - 1;
  const clip = useAnimatedStyle(() => {
    const k = opening.get();
    return {
      height: (HEAD + ROW + extraRows * ROW * k) * (1 - sceneLayout(sheetTop.get(), width).tucked),
    };
  });
  const window = useAnimatedStyle(() => {
    const k = opening.get();
    return { height: Math.max(0, ROW + extraRows * ROW * k) };
  });
  const grid = useAnimatedStyle(() => ({
    transform: [{ translateY: -(1 - opening.get()) * weekRow * ROW }],
  }));
  return (
    <Animated.View style={[styles.clip, clip]}>
      <Pressable
        feedback="none"
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={onToggle}
        style={styles.title}
      >
        <Text variant="monthTitle" ink={ink.ink}>
          {monthName(today)}
        </Text>
        <Chevron open={open} ink={ink.ink} />
      </Pressable>
      <View style={styles.letters}>
        {weekdayLetters.map((letter, index) => (
          <View key={`${letter}-${String(index)}`} style={styles.letter}>
            <Text variant="weekday" ink={ink.mute} align="center">
              {letter}
            </Text>
          </View>
        ))}
      </View>
      <Animated.View style={[styles.window, window]}>
        <Animated.View style={grid}>
          {rows.map((cells, index) => (
            <MonthRow
              key={dateKey(cells[0]?.date ?? today)}
              cells={cells}
              hidden={!open && index !== weekRow}
              day={{ ink, today, selected, goal, onSelect }}
              fibreByDay={fibreByDay}
            />
          ))}
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  clip: { overflow: 'hidden', marginHorizontal: -8 },
  title: {
    height: TITLE,
    marginLeft: 8,
    paddingRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 7,
  },
  chevron: {
    width: CHEVRON,
    height: CHEVRON,
    borderRightWidth: CHEVRON_STROKE,
    borderBottomWidth: CHEVRON_STROKE,
  },
  letters: { flexDirection: 'row', height: LETTERS },
  letter: { flex: 1 },
  window: { overflow: 'hidden' },
  row: { flexDirection: 'row', height: ROW },
  cell: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  disc: {
    width: DISC,
    height: DISC,
    borderRadius: DISC / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
