import {
  Pressable,
  Text,
  fixedColors,
  sceneColors,
  useBottomSheet,
  withAlpha,
  withApproach,
} from '@fibermax/design-system';
import { useState } from 'react';
import type { ComponentRef, RefObject } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated, { useScrollOffset } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { resetToday } from '@/shared/meals';
import type { MealsView } from '@/shared/meals';
import { useAskPillCollapse } from '@/shared/navigation';
import { TodayCalendar } from './TodayCalendar.component';
import { TodayMealRow } from './TodayMealRow.component';
import { TodaySheetHead } from './TodaySheetHead.component';
import type { SelectedDay } from './useSelectedDay.hook';
import { useSceneInk } from './useSceneInk.hook';

type ViewHandle = ComponentRef<typeof View>;

const DETENT_LABELS = ['Expanded', 'Collapsed'] as const;
const GUTTER = 22;
const RADIUS = 32;
const SHADOW_ALPHA = 0.1;
const HANDLE_REACH = 16;
const MONTH_RATE = 13;
const MONTH_SETTLE = 0.002;
const LIST_BOTTOM = 120;
const RULE = 1.5;

type TodaySheetProps = {
  meals: MealsView;
  day: SelectedDay;
  grams: number;
  snapPoints: readonly number[];
  sheetTop: SharedValue<number>;
  monthOpening: SharedValue<number>;
  locked: boolean;
  counterRef: RefObject<ViewHandle | null>;
  stickerRef: RefObject<ViewHandle | null>;
  landing: boolean;
  bumps: number;
  onSnap: (index: number) => void;
};

function useMonth(opening: SharedValue<number>) {
  const [open, setOpen] = useState(false);
  const set = (next: boolean) => {
    setOpen(next);
    opening.set(withApproach(next ? 1 : 0, MONTH_RATE, MONTH_SETTLE));
  };
  return { open, opening, set };
}

function SheetList({ meals, day, landing, stickerRef }: TodaySheetProps) {
  const ink = useSceneInk();
  return (
    <>
      <View style={styles.listTitle}>
        <Text variant="listTitle" ink={ink.mute}>
          {day.isToday ? 'Eaten today' : `Eaten on ${day.weekday}`}
        </Text>
      </View>
      <View>
        {day.meals.map((meal, index) => (
          <TodayMealRow
            key={meal.id}
            meal={meal}
            first={index === 0}
            fresh={meal.id === meals.freshId}
            hideSticker={landing && meal.id === meals.freshId}
            stickerRef={meal.id === meals.freshId ? stickerRef : undefined}
          />
        ))}
      </View>
      <View style={[styles.fine, { borderColor: ink.tint }]}>
        <Text variant="finePrint" ink={ink.mute}>
          Fibre figures are estimates. Not medical advice.
        </Text>
        {day.isToday ? (
          <Pressable
            feedback="none"
            accessibilityRole="button"
            onPress={resetToday}
            style={styles.again}
          >
            <Text variant="finePrintAction" ink={ink.deep}>
              Start today again
            </Text>
          </Pressable>
        ) : null}
      </View>
    </>
  );
}

type Month = ReturnType<typeof useMonth>;

type SheetGrabProps = {
  props: TodaySheetProps;
  month: Month;
  index: number;
  onHandle: () => void;
  onMonth: () => void;
};

function SheetGrab({ props, month, index, onHandle, onMonth }: SheetGrabProps) {
  const { meals, day, sheetTop } = props;
  const ink = useSceneInk();
  return (
    <View style={styles.grab}>
      <Pressable
        feedback="none"
        onPress={onHandle}
        accessibilityRole="adjustable"
        accessibilityLabel="Today’s food"
        accessibilityValue={{ text: DETENT_LABELS[index] ?? DETENT_LABELS[1] }}
        hitSlop={HANDLE_REACH}
        style={[styles.handle, { backgroundColor: ink.soft }]}
      />
      <TodayCalendar
        today={meals.now}
        selected={day.selected}
        onSelect={(date) => {
          if (month.open) month.set(false);
          day.setSelected(date);
        }}
        fibreByDay={meals.fibreByDay}
        goal={meals.goal}
        sheetTop={sheetTop}
        open={month.open}
        opening={month.opening}
        onToggle={onMonth}
      />
      <TodaySheetHead
        title={day.isToday ? 'Today' : day.weekday}
        plants={day.plants}
        grams={props.grams}
        goal={meals.goal}
        bumps={props.bumps}
        sheetTop={sheetTop}
        counterRef={props.counterRef}
      />
    </View>
  );
}

function sheetFrame(height: number, top: number, locked: boolean) {
  return [
    styles.sheet,
    {
      height: height - top,
      boxShadow: [
        {
          offsetX: 0,
          offsetY: -12,
          blurRadius: 40,
          color: withAlpha(sceneColors.warmShadow, SHADOW_ALPHA),
        },
      ],
      pointerEvents: locked ? ('none' as const) : ('auto' as const),
    },
  ];
}

export function TodaySheet(props: TodaySheetProps) {
  const { snapPoints, sheetTop, monthOpening, locked, onSnap } = props;
  const { height } = useWindowDimensions();
  const month = useMonth(monthOpening);
  const { index, sheetGesture, sheetStyle, scrollGesture, scrollRef, scrollHandler, toggle, step } =
    useBottomSheet({
      snapPoints,
      initialIndex: snapPoints.length - 1,
      position: sheetTop,
      onSnap: (next) => {
        if (next !== 0) month.set(false);
        onSnap(next);
      },
    });
  useAskPillCollapse(useScrollOffset(scrollRef));
  const expanded = index === 0;
  const toggleMonth = () => {
    if (locked) return;
    if (!month.open && !expanded) step('expand');
    month.set(!month.open);
  };
  return (
    <GestureDetector gesture={sheetGesture}>
      <Animated.View style={[sheetFrame(height, snapPoints[0] ?? 0, locked), sheetStyle]}>
        <SheetGrab
          props={props}
          month={month}
          index={index}
          onHandle={toggle}
          onMonth={toggleMonth}
        />
        <GestureDetector gesture={scrollGesture}>
          <Animated.ScrollView
            ref={scrollRef}
            onScroll={scrollHandler}
            scrollEnabled={expanded}
            pointerEvents={expanded ? 'auto' : 'none'}
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
            contentContainerStyle={styles.list}
          >
            <SheetList {...props} />
          </Animated.ScrollView>
        </GestureDetector>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: RADIUS,
    borderTopRightRadius: RADIUS,
    backgroundColor: fixedColors.white,
  },
  grab: { paddingTop: 10, paddingHorizontal: GUTTER, paddingBottom: 16 },
  handle: { width: 40, height: 5, borderRadius: 3, alignSelf: 'center', marginBottom: 12 },
  list: { paddingHorizontal: GUTTER, paddingBottom: LIST_BOTTOM },
  listTitle: { paddingTop: 2, paddingBottom: 6 },
  fine: { paddingTop: 18, marginTop: 4, borderTopWidth: RULE },
  again: { alignSelf: 'flex-start', marginTop: 12, paddingVertical: 6 },
});
