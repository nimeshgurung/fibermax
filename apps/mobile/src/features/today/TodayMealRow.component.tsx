import { totalGrams } from '@fibermax/api-contract';
import {
  MicrobeGlyph,
  Pressable,
  Text,
  fixedColors,
  radius,
  timingConfig,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import type { ComponentRef, RefObject } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { microbeKind, toMealRow } from '@/shared/meals';
import type { MealsView } from '@/shared/meals';
import { mealName } from './today.utils';
import { useSceneInk } from './useSceneInk.hook';

type LoggedMeal = MealsView['today'][number];

type TodayMealRowProps = {
  meal: LoggedMeal;
  first: boolean;
  fresh: boolean;
  hideSticker?: boolean;
  stickerRef?: RefObject<ComponentRef<typeof View> | null>;
};

const LEAD = 52;
const STICKER = 46;
const STICKER_TURN = '-7deg';
const RING = 2.5;
const ARRIVE_DROP = -16;
const ARRIVE = 600;
const OPEN = 350;
const STICKER_SHADOW = 0.24;
const ITEMS_INDENT = 62;

function useArrival(fresh: boolean) {
  const shown = useSharedValue(fresh ? 0 : 1);
  useEffect(() => {
    if (fresh) shown.set(withTiming(1, timingConfig(ARRIVE, { easing: 'arrive' })));
  }, [fresh, shown]);
  return useAnimatedStyle(() => ({
    opacity: shown.get(),
    transform: [{ translateY: ARRIVE_DROP * (1 - shown.get()) }],
  }));
}

function Items({ meal, open }: { meal: LoggedMeal; open: boolean }) {
  const ink = useSceneInk();
  const [height, setHeight] = useState(0);
  const share = useSharedValue(0);
  useEffect(() => {
    share.set(withTiming(open ? 1 : 0, timingConfig(OPEN, { easing: 'arrive' })));
  }, [open, share]);
  const style = useAnimatedStyle(() => ({ height: height * share.get() }));
  return (
    <Animated.View style={[styles.clip, style]}>
      <View
        style={styles.items}
        onLayout={(event) => {
          setHeight(event.nativeEvent.layout.height);
        }}
      >
        {meal.foods.map((food) => (
          <View key={food.label} style={styles.item}>
            <MicrobeGlyph kind={microbeKind(food)} />
            <View style={{ flex: 1 }}>
              <Text variant="mealItem" ink={ink.ink}>
                {food.label + (food.group === 'not-plant' ? ', nothing new for your microbes' : '')}
              </Text>
            </View>
            <Text variant="mealItemGrams" ink={ink.mute}>
              {`${food.grams} g`}
            </Text>
          </View>
        ))}
      </View>
    </Animated.View>
  );
}

function gramsLabel(grams: number) {
  return grams ? `+${grams} g` : '0 g';
}

function stickerShadow() {
  return [
    { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: RING, color: fixedColors.white },
    { offsetX: 0, offsetY: 3, blurRadius: 9, color: withAlpha(fixedColors.black, STICKER_SHADOW) },
  ];
}

function MealLead({
  meal,
  hideSticker,
  stickerRef,
}: Pick<TodayMealRowProps, 'meal' | 'hideSticker' | 'stickerRef'>) {
  const ink = useSceneInk();
  if (!meal.photo) {
    return (
      <Text variant="mealTime" ink={ink.mute}>
        {toMealRow(meal).time}
      </Text>
    );
  }
  return (
    <View ref={stickerRef} collapsable={false} style={styles.slot}>
      <Image
        source={meal.photo}
        style={[styles.sticker, { opacity: hideSticker ? 0 : 1, boxShadow: stickerShadow() }]}
      />
    </View>
  );
}

export function TodayMealRow({
  meal,
  first,
  fresh,
  hideSticker = false,
  stickerRef,
}: TodayMealRowProps) {
  const ink = useSceneInk();
  const [open, setOpen] = useState(false);
  const arrival = useArrival(fresh);
  const grams = totalGrams(meal.foods);
  const row = toMealRow(meal);
  return (
    <Animated.View style={[first ? null : { borderTopWidth: 1.5, borderColor: ink.tint }, arrival]}>
      <Pressable
        feedback="none"
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={`${row.time}, ${mealName(meal.foods)}, ${grams} grams`}
        onPress={() => {
          setOpen((was) => !was);
        }}
        style={styles.row}
      >
        <View style={styles.lead}>
          <MealLead meal={meal} hideSticker={hideSticker} stickerRef={stickerRef} />
        </View>
        <View style={{ flex: 1 }}>
          <Text variant="mealName" ink={ink.ink}>
            {mealName(meal.foods)}
          </Text>
          <View style={styles.dots}>
            {meal.foods.map((food) => (
              <MicrobeGlyph key={food.label} kind={microbeKind(food)} />
            ))}
          </View>
        </View>
        <Text variant="mealGrams" ink={grams ? ink.deep : ink.mute}>
          {gramsLabel(grams)}
        </Text>
      </Pressable>
      <Items meal={meal} open={open} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 13 },
  lead: { width: LEAD },
  slot: { width: STICKER, height: STICKER },
  sticker: {
    width: STICKER,
    height: STICKER,
    borderRadius: radius.full,
    transform: [{ rotate: STICKER_TURN }],
  },
  dots: { flexDirection: 'row', gap: 4, marginTop: 6, minHeight: 22 },
  clip: { overflow: 'hidden' },
  items: { position: 'absolute', left: ITEMS_INDENT, right: 0, top: 0 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 11 },
});
