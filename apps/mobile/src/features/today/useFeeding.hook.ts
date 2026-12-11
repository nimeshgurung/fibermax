import { feedingBeats, useTheme } from '@fibermax/design-system';
import type { MascotHandle, Rect } from '@fibermax/design-system';
import { useCallback, useRef, useState } from 'react';
import type { ComponentRef, RefObject } from 'react';
import type { View } from 'react-native';
import { useWindowDimensions } from 'react-native';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { microbeKind } from '@/shared/meals';
import type { Food } from '@/shared/meals';
import { sceneMeasure } from './today-scene.constants';
import { mascotPoint, sceneLayout } from './today-scene.utils';
import type { PoseOverride } from './today.utils';

type ViewHandle = ComponentRef<typeof View>;

export type FeedSource = { food: Food; from: Rect; key: string };

type Bead = { label: string; fill: string; from: Rect; key: string };
type Plus = { grams: number; from: { x: number; y: number }; to: Rect; key: number };

const MAX_KICK = { swallow: -2.4, chew: -2, settle: -1.6 } as const;

export const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

export function windowRect(view: ViewHandle | null): Promise<Rect | null> {
  return new Promise((resolve) => {
    if (!view) {
      resolve(null);
      return;
    }
    view.measureInWindow((x, y, width, height) => {
      resolve({ x, y, width, height });
    });
  });
}

function play(progress: SharedValue<number>, ms: number) {
  progress.set(0);
  progress.set(withTiming(1, { duration: ms, easing: Easing.linear }));
  return wait(ms);
}

type FeedingDeps = {
  sheetTop: SharedValue<number>;
  maxRef: RefObject<MascotHandle | null>;
  counterRef: RefObject<ViewHandle | null>;
  setOverride: (pose: PoseOverride) => void;
};

function usePlusFlight(sheetTop: SharedValue<number>, counterRef: RefObject<ViewHandle | null>) {
  const { width } = useWindowDimensions();
  const plusProgress = useSharedValue(0);
  const [plus, setPlus] = useState<Plus | null>(null);
  const [bumps, setBumps] = useState(0);
  const plusKeyRef = useRef(0);
  const launchPlus = useCallback(
    async (grams: number) => {
      const to = await windowRect(counterRef.current);
      if (!to) return;
      const { mascot } = sceneLayout(sheetTop.get(), width);
      plusKeyRef.current += 1;
      setPlus({
        grams,
        from: {
          x: mascot.x + mascot.size * sceneMeasure.plusX,
          y: mascot.y + mascot.size * sceneMeasure.plusY,
        },
        to,
        key: plusKeyRef.current,
      });
      await play(plusProgress, feedingBeats.plusFlight);
      setPlus(null);
      setBumps((count) => count + 1);
    },
    [counterRef, plusProgress, sheetTop, width],
  );
  return { plus, plusProgress, bumps, launchPlus };
}

export function useFeeding({ sheetTop, maxRef, counterRef, setOverride }: FeedingDeps) {
  const { width } = useWindowDimensions();
  const { family } = useTheme();
  const beadProgress = useSharedValue(0);
  const [bead, setBead] = useState<Bead | null>(null);
  const [eaten, setEaten] = useState<readonly Food[]>([]);
  const [grown, setGrown] = useState<readonly Food[]>([]);
  const [burstFrom, setBurstFrom] = useState<{ x: number; y: number } | null>(null);
  const [gone, setGone] = useState<ReadonlySet<string>>(() => new Set());
  const { plus, plusProgress, bumps, launchPlus } = usePlusFlight(sheetTop, counterRef);

  const chipFill = useCallback(
    (food: Food) => {
      const kind = microbeKind(food);
      return kind < 0
        ? family.nonPlant.chip
        : (family.families[kind % family.families.length]?.chip ?? family.nonPlant.chip);
    },
    [family],
  );

  const swallow = useCallback(
    async (source: FeedSource) => {
      setOverride('open');
      await wait(feedingBeats.mouthOpen);
      setGone((hidden) => new Set(hidden).add(source.key));
      setBead({
        label: source.food.label,
        fill: chipFill(source.food),
        from: source.from,
        key: source.key,
      });
      await play(beadProgress, feedingBeats.beadFlight);
      setBead(null);
      setOverride('chew');
      maxRef.current?.kick(MAX_KICK.swallow);
      maxRef.current?.munch(feedingBeats.swallow + feedingBeats.chew + feedingBeats.rest);
      setEaten((foods) => [...foods, source.food]);
      void launchPlus(source.food.grams);
      await wait(feedingBeats.swallow);
      maxRef.current?.kick(MAX_KICK.chew);
      setBurstFrom(mascotPoint(sheetTop.get(), width, sceneMeasure.forkShare));
      setGrown((foods) => [...foods, source.food]);
      await wait(feedingBeats.chew);
      maxRef.current?.kick(MAX_KICK.settle);
      await wait(feedingBeats.rest);
    },
    [beadProgress, chipFill, launchPlus, maxRef, setOverride, sheetTop, width],
  );

  const clear = useCallback(() => {
    setEaten([]);
    setGrown([]);
    setGone(new Set());
    setBurstFrom(null);
  }, []);

  return {
    bead,
    beadProgress,
    plus,
    plusProgress,
    eaten,
    grown,
    burstFrom,
    bumps,
    gone,
    swallow,
    clear,
    chipFill,
  };
}
