import { feedingBeats, withSheetSpring } from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import { startTransition, useCallback, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import type { ImageSourcePropType, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { setTabChromeHidden } from '@/shared/navigation';
import { logMeal, useMeals } from '@/shared/meals';
import { todayStartFoods } from './today-start.data';
import { sceneStops } from './today-scene.constants';
import { isLowMood, mealReaction, pokeReaction } from './today.utils';
import type { MaxMove, PoseOverride, ScenePhase } from './today.utils';
import { useFeeding, wait } from './useFeeding.hook';
import type { FeedSource } from './useFeeding.hook';
import { useMaxSpeech } from './useMaxSpeech.hook';

type ViewHandle = ComponentRef<typeof View>;

function moveMax(max: MascotHandle | null, move: MaxMove) {
  if (move.kick) max?.kick(move.kick);
  for (const hop of move.hops) {
    setTimeout(() => max?.jump(hop.height), hop.at);
  }
}

function useScenePhase(sheetTop: SharedValue<number>) {
  const [shownPhase, setShownPhase] = useState<ScenePhase>('home');
  const busy = useSharedValue(0);
  const setPhase = useCallback(
    (next: ScenePhase) => {
      const away = next !== 'home';
      busy.set(away ? 1 : 0);
      setTabChromeHidden(away);
      sheetTop.set(withSheetSpring(away ? sceneStops.tuck : sceneStops.peek));
      startTransition(() => {
        setShownPhase(next);
      });
    },
    [busy, sheetTop],
  );
  return { shownPhase, busy, setPhase };
}

export function useTodayRun() {
  const meals = useMeals(todayStartFoods);
  const sheetTop = useSharedValue<number>(sceneStops.peek);
  const maxRef = useRef<MascotHandle>(null);
  const counterRef = useRef<ViewHandle>(null);
  const { shownPhase, busy, setPhase } = useScenePhase(sheetTop);
  const monthOpening = useSharedValue(0);
  const [override, setOverride] = useState<PoseOverride>(null);
  const [expanded, setExpanded] = useState(false);
  const [growingFor, setGrowingFor] = useState<string | null>(null);
  const pokesRef = useRef(0);
  const speech = useMaxSpeech();
  const feeding = useFeeding({ sheetTop, maxRef, counterRef, setOverride });

  const eat = useCallback(
    async (sources: readonly FeedSource[], photo?: ImageSourcePropType) => {
      setPhase('eat');
      setGrowingFor(meals.freshId);
      const day = { grams: meals.todayGrams, goal: meals.goal, plants: meals.todayPlants };
      for (const source of sources) await feeding.swallow(source);
      const foods = sources.map((source) => source.food);
      const reaction = mealReaction(foods, day);
      setOverride(reaction.pose);
      moveMax(maxRef.current, reaction.move);
      speech.say(reaction.line, feedingBeats.reactionHold);
      await wait(reaction.hold);
      logMeal(foods, photo);
      feeding.clear();
      setPhase('home');
      await wait(feedingBeats.settle);
      setOverride(null);
    },
    [feeding, meals, setPhase, speech],
  );

  const poke = useCallback(() => {
    if (shownPhase !== 'home') return;
    if (expanded) {
      setExpanded(false);
      return;
    }
    const reaction = pokeReaction(isLowMood(meals.todayGrams, meals.goal), pokesRef.current);
    moveMax(maxRef.current, reaction.move);
    speech.say(reaction.line, feedingBeats.pokeHold);
    pokesRef.current += 1;
  }, [expanded, meals.goal, meals.todayGrams, shownPhase, speech]);

  return {
    meals,
    sheetTop,
    maxRef,
    counterRef,
    phase: shownPhase,
    busy,
    monthOpening,
    setPhase,
    override,
    setOverride,
    expanded,
    setExpanded,
    speech,
    feeding,
    growing: growingFor === meals.freshId ? feeding.grown : [],
    eat,
    poke,
  };
}

export type TodayRun = ReturnType<typeof useTodayRun>;
