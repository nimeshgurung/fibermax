import {
  hapticForInteraction,
  playHaptic,
  stagger,
  usePrefersReducedMotion,
  useThemeControls,
} from '@fibermax/design-system';
import type { MascotHandle, Rect } from '@fibermax/design-system';
import type { TallyFood } from '@fibermax/api-contract';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { RefObject } from 'react';
import type { LayoutRectangle } from 'react-native';
import { emptyDayProgress } from '../onboarding.constants';
import { sumGrams } from '../onboarding.utils';
import { liftMotion } from './lift.motion';

type Frames = {
  sentence: LayoutRectangle | null;
  column: LayoutRectangle | null;
  words: Readonly<Record<number, LayoutRectangle>>;
};

function wordInColumn(frames: Frames, food: number): Rect | undefined {
  const word = frames.words[food];
  if (!word || !frames.sentence || !frames.column) return undefined;
  return {
    x: frames.sentence.x + word.x - frames.column.x,
    y: frames.sentence.y + word.y - frames.column.y,
    width: word.width,
    height: word.height,
  };
}

export function useTallyLift(
  foods: readonly TallyFood[],
  goalGrams: number,
  maxRef: RefObject<MascotHandle | null>,
) {
  const { setProgress } = useThemeControls();
  const reduceMotion = usePrefersReducedMotion();
  const [frames, setFrames] = useState<Frames>({ sentence: null, column: null, words: {} });
  const [launched, setLaunched] = useState(0);
  const [landed, setLanded] = useState(0);
  const done = landed >= foods.length;
  const grams = sumGrams(foods.slice(0, landed));

  useEffect(() => {
    const timer = setTimeout(
      () => {
        setLaunched((current) => Math.max(current, 1));
      },
      reduceMotion ? 0 : liftMotion.firstLiftAfterMs,
    );
    return () => {
      clearTimeout(timer);
    };
  }, [reduceMotion]);

  useEffect(() => {
    setProgress(Math.max(emptyDayProgress, grams / goalGrams));
  }, [grams, goalGrams, setProgress]);

  useEffect(() => {
    if (!done) return;
    playHaptic(hapticForInteraction.taskComplete);
    maxRef.current?.hop();
  }, [done, maxRef]);

  const onLanded = useCallback(
    (index: number) => {
      setLanded((current) => Math.max(current, index + 1));
      playHaptic(hapticForInteraction.selectionChange);
      maxRef.current?.poke();
      setTimeout(
        () => {
          setLaunched((current) => Math.max(current, index + 2));
        },
        reduceMotion ? 0 : stagger.relaxed,
      );
    },
    [maxRef, reduceMotion],
  );

  const origins = useMemo(
    () => foods.map((_, index) => wordInColumn(frames, index)),
    [foods, frames],
  );

  return {
    launched,
    done,
    grams,
    origins,
    onLanded,
    measureSentence: (sentence: LayoutRectangle) => {
      setFrames((current) => (current.sentence ? current : { ...current, sentence }));
    },
    measureColumn: (column: LayoutRectangle) => {
      setFrames((current) => (current.column ? current : { ...current, column }));
    },
    measureWord: (food: number, word: LayoutRectangle) => {
      setFrames((current) =>
        current.words[food] ? current : { ...current, words: { ...current.words, [food]: word } },
      );
    },
  };
}
