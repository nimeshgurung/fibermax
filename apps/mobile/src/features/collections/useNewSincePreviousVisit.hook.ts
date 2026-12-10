import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { newFoodPop, newSlotPop } from './collections.motion';
import type { CollectedPlant } from './collections.types';
import { filledKeys } from './collections.utils';

const NO_POPS: ReadonlyMap<string, number> = new Map();

function popDelaysFor(
  foods: readonly string[],
  slots: readonly string[],
): ReadonlyMap<string, number> {
  const delays = new Map<string, number>();
  foods.forEach((key, index) => delays.set(key, newFoodPop.delay + index * newFoodPop.step));
  slots.forEach((key, index) => delays.set(key, newSlotPop.delay + index * newSlotPop.step));
  return delays;
}

const foodKeys = (collected: readonly CollectedPlant[]) =>
  collected.map((each) => `f:${each.plant.id}`);

export function useNewSincePreviousVisit(
  collected: readonly CollectedPlant[],
  collectedAtStart: readonly CollectedPlant[],
) {
  const seenFoodsRef = useRef<ReadonlySet<string>>(new Set(foodKeys(collectedAtStart)));
  const seenSlotsRef = useRef<ReadonlySet<string>>(filledKeys(collectedAtStart));
  const [delays, setDelays] = useState(NO_POPS);
  const latestRef = useRef(collected);
  useEffect(() => {
    latestRef.current = collected;
  }, [collected]);
  useFocusEffect(
    useCallback(() => {
      const foods = foodKeys(latestRef.current);
      const slots = [...filledKeys(latestRef.current)];
      const oldFoods = seenFoodsRef.current;
      const oldSlots = seenSlotsRef.current;
      seenFoodsRef.current = new Set(foods);
      seenSlotsRef.current = new Set(slots);
      const fresh = popDelaysFor(
        foods.filter((key) => !oldFoods.has(key)),
        slots.filter((key) => !oldSlots.has(key)),
      );
      if (fresh.size) setDelays(fresh);
      return () => {
        setDelays(NO_POPS);
      };
    }, []),
  );
  return delays;
}
