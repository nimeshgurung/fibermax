import {
  BottomSheet,
  Button,
  FibreCounter,
  MealRow,
  ProgressSquiggle,
  Text,
  WeekStrip,
  dateKey,
  space,
} from '@fibermax/design-system';
import { useMemo, useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { plantsIn, resetToday, toMealRow } from '@/shared/meals';
import type { MealsView } from '@/shared/meals';
import { useTabChromeInset } from '@/shared/navigation';

const DETENT_LABELS = ['Expanded', 'Collapsed'] as const;
const PEEK_MAX_SHARE = 0.62;

type TodaySheetProps = {
  meals: MealsView;
  peekTop: number;
};

function plantWords(count: number): string {
  return count === 1 ? '1 plant' : `${count} plants`;
}

function useSelectedDay(meals: MealsView) {
  const [selected, setSelected] = useState(meals.now);
  const key = dateKey(selected);
  const isToday = key === dateKey(meals.now);
  return useMemo(() => {
    const dayMeals = isToday ? meals.today : meals.allMeals.filter((meal) => meal.day === key);
    return {
      selected,
      setSelected,
      isToday,
      title: isToday
        ? 'Today'
        : selected.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric' }),
      meals: dayMeals,
      grams: meals.fibreByDay[key] ?? 0,
      plants: plantsIn(dayMeals).length,
      eaten: [...dayMeals].reverse().flatMap((meal) => toMealRow(meal).items),
    };
  }, [isToday, key, meals, selected]);
}

export function TodaySheet({ meals, peekTop }: TodaySheetProps) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const chromeInset = useTabChromeInset();
  const day = useSelectedDay(meals);
  const snapPoints = useMemo(
    () => [insets.top + space.sm, Math.min(peekTop, height * PEEK_MAX_SHARE)],
    [height, insets.top, peekTop],
  );
  return (
    <BottomSheet
      snapPoints={snapPoints}
      initialIndex={1}
      detentLabels={DETENT_LABELS}
      accessibilityLabel="Today’s food"
    >
      <WeekStrip
        today={meals.now}
        selectedDate={day.selected}
        onSelectDate={day.setSelected}
        fibreByDay={meals.fibreByDay}
        goal={meals.goal}
        weekStart={1}
      />
      <View style={{ gap: space.xxs }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: space.sm }}>
          <Text variant="subheadline" emphasized>
            {day.title}
          </Text>
          <Text variant="subheadline" color="textMuted">
            {plantWords(day.plants)}
          </Text>
        </View>
        <FibreCounter grams={day.grams} goal={meals.goal} />
      </View>
      <ProgressSquiggle grams={day.grams} goal={meals.goal} eatenInOrder={day.eaten} />
      <View>
        <Text variant="footnote" color="textMuted" emphasized>
          {day.isToday ? 'Eaten today' : 'Eaten that day'}
        </Text>
        {day.meals.map((meal, index) => (
          <MealRow
            key={meal.id}
            meal={toMealRow(meal)}
            separated={index > 0}
            fresh={meal.id === meals.freshId}
          />
        ))}
      </View>
      <View style={{ alignItems: 'center', gap: space.xs, paddingBottom: chromeInset }}>
        <Text variant="footnote" color="textMuted" align="center">
          Fibre figures are estimates. Not medical advice.
        </Text>
        {day.isToday ? (
          <Button label="Start today again" variant="plain" size="compact" onPress={resetToday} />
        ) : null}
      </View>
    </BottomSheet>
  );
}
