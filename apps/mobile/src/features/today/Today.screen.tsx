import { Screen, controlHeight, mascotSize, space } from '@fibermax/design-system';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMeals } from '@/shared/meals';
import { AddFoodSheet } from './AddFoodSheet.component';
import { FoodFlight } from './FoodFlight.component';
import { TodayScene } from './TodayScene.component';
import { TodaySheet } from './TodaySheet.component';
import { maxMood } from './today.utils';
import { useFeedMax } from './useFeedMax.hook';

const BUBBLE_ALLOWANCE = space.giant + space.xl;

export function TodayScreen() {
  const insets = useSafeAreaInsets();
  const meals = useMeals();
  const { flight, flying, launchRef, mouthRef, maxRef, poke, feed, reaction, lastGrams } =
    useFeedMax(meals.todayPlants);
  const [adding, setAdding] = useState(false);
  const mood = maxMood({
    grams: meals.todayGrams,
    goal: meals.goal,
    reaction,
    lastGrams,
  });
  const peekTop =
    insets.top + space.lg + controlHeight.regular + BUBBLE_ALLOWANCE + mascotSize.regular;

  return (
    <Screen gutter={false} gap="none">
      <TodayScene
        launchRef={launchRef}
        mouthRef={mouthRef}
        maxRef={maxRef}
        onPoke={poke}
        pose={mood.pose}
        line={mood.line}
        onAddFood={() => {
          setAdding(true);
        }}
      />
      <TodaySheet meals={meals} peekTop={peekTop} />
      <FoodFlight flight={flight} food={flying} />
      <AddFoodSheet
        visible={adding}
        onDismiss={() => {
          setAdding(false);
        }}
        onPick={(food) => {
          setAdding(false);
          void feed(food);
        }}
      />
    </Screen>
  );
}
