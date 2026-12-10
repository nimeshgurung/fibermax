import { usePrefersReducedMotion } from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import { createContext, use, useCallback, useMemo, useRef, useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { wellFedDay, wellFedProgress } from '../onboarding.constants';
import { sceneFrame, sceneLayout, sheetStops } from '../onboarding.motion';
import type { SheetStop } from '../onboarding.motion';
import type {
  CardHandle,
  ChipHandle,
  Scene,
  SceneLook,
  ScenePoint,
  SceneRect,
} from './scene.types';
import { useKeyboardCeiling } from './useKeyboardCeiling.hook';
import { useSheetFollow } from './useSheetFollow.hook';

const SceneContext = createContext<Scene | null>(null);

export const SceneProvider = SceneContext.Provider;

const firstLook: SceneLook = {
  line: '',
  pose: 'idle',
  listening: false,
  thinking: false,
  step: null,
  trouble: 'tally',
  head: 'none',
  hint: 'Speak',
  typing: false,
  words: [],
  picked: false,
  colony: wellFedDay,
  progress: wellFedProgress,
  chips: [],
  tallyGrams: 0,
  gramsTo: 0,
  arrow: false,
  cards: [],
  handoff: 'none',
  badge: false,
  pills: false,
  locked: 0,
};

function sheetY(stop: SheetStop, screenHeight: number): number {
  return screenHeight - (sceneFrame.height - sheetStops[stop]);
}

function useSceneRefs() {
  const maxRef = useRef<MascotHandle>(null);
  const chipsRef = useRef<(ChipHandle | null)[]>([]);
  const cardsRef = useRef<(CardHandle | null)[]>([]);
  const wordRectsRef = useRef<(SceneRect | null)[]>([]);
  const planTabRef = useRef<ScenePoint | null>(null);
  const noteWord = useCallback((index: number, rect: SceneRect) => {
    wordRectsRef.current[index] = rect;
  }, []);
  const notePlanTab = useCallback((point: ScenePoint) => {
    planTabRef.current = point;
  }, []);
  return useMemo(
    () => ({
      maxRef,
      chips: chipsRef,
      cards: cardsRef,
      wordRects: wordRectsRef,
      planTab: planTabRef,
      noteWord,
      notePlanTab,
    }),
    [notePlanTab, noteWord],
  );
}

export function useSceneState(): Scene {
  const { height } = useWindowDimensions();
  const still = usePrefersReducedMotion();
  const [look, setLook] = useState(firstLook);
  const ceiling = useKeyboardCeiling(height, sceneLayout.typingRoom);
  const { sheet, target } = useSheetFollow(sheetY('tuck', height), still, ceiling);
  const hop = useSharedValue(0);
  const level = useSharedValue(0);
  const refs = useSceneRefs();

  const patch = useCallback((change: Partial<SceneLook>) => {
    setLook((current) => ({ ...current, ...change }));
  }, []);

  const moveSheet = useCallback(
    (stop: SheetStop) => {
      target.set(sheetY(stop, height));
    },
    [height, target],
  );

  return useMemo(
    () => ({
      look,
      patch,
      still,
      sheet,
      ceiling,
      hop,
      level,
      moveSheet,
      ...refs,
      screenHeight: height,
    }),
    [ceiling, height, hop, level, look, moveSheet, patch, refs, sheet, still],
  );
}

export function useScene(): Scene {
  const scene = use(SceneContext);
  if (!scene) throw new Error('useScene needs the onboarding scene around it.');
  return scene;
}
