import { usePrefersReducedMotion } from '@fibermax/design-system';
import type { MascotHandle, MascotPose } from '@fibermax/design-system';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { addToGut, fedGut, getChallenges, logFoods } from '../challenges.store';
import type { GutChip } from './FlyingChips.component';
import { eatAll, mealChips, myPill, nextGutFoods, yoursSpot } from './gut-feed.utils';
import type { FeedRun, Point } from './gut-feed.utils';
import { gutTiming } from './gut.motion';
import type { Crowd } from './useCrowd.hook';
import type { GutPill } from './useGutPills.hook';

type FeedDeps = {
  crowd: Crowd;
  maxRef: RefObject<MascotHandle | null>;
  mouth: Point;
  clampY: readonly [number, number];
  setPose: (pose: MascotPose) => void;
  say: (text: string) => void;
  push: (pill: Omit<GutPill, 'id'>) => void;
};

function useAliveWait() {
  const still = usePrefersReducedMotion();
  const aliveRef = useRef(true);
  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);
  return useCallback(
    (ms: number) =>
      new Promise<boolean>((resolve) => {
        setTimeout(
          () => {
            resolve(aliveRef.current);
          },
          still ? 0 : ms,
        );
      }),
    [still],
  );
}

export function useGutFeed({ crowd, maxRef, mouth, clampY, setPose, say, push }: FeedDeps) {
  const wait = useAliveWait();
  const [busy, setBusy] = useState(false);
  const [chips, setChips] = useState<GutChip[]>([]);
  const [yours, setYours] = useState<(Point & { id: number }) | null>(null);
  const run = useMemo<FeedRun>(
    () => ({ wait, setChips, setPose, maxRef, crowd, mouth }),
    [crowd, maxRef, mouth, setPose, wait],
  );

  const showYours = useCallback(
    async (born: readonly Point[], meal: number) => {
      const spot = yoursSpot(born, clampY);
      if (spot) setYours({ ...spot, id: meal });
      setBusy(false);
      if (!(await wait(gutTiming.joyHold))) return;
      setPose('idle');
      if (!(await wait(gutTiming.yoursHold - gutTiming.joyHold))) return;
      setYours(null);
    },
    [clampY, setPose, wait],
  );

  const digest = useCallback(
    async (made: GutChip[], foods: readonly string[], meal: number) => {
      const born = await eatAll(run, made);
      if (!born) return;
      fedGut(born.length);
      push(myPill(made, foods));
      addToGut(foods.length);
      setPose('joy');
      maxRef.current?.hop();
      say('That’s yours, glowing. Can you spot it?');
      if (await wait(gutTiming.afterMeal)) await showYours(born, meal);
    },
    [maxRef, push, run, say, setPose, showYours, wait],
  );

  const feed = useCallback(async () => {
    const meal = getChallenges().gutMeals;
    const foods = nextGutFoods(busy, meal);
    if (!foods) return;
    setBusy(true);
    logFoods(foods);
    const made = mealChips(foods, meal);
    setChips(made);
    if (await wait(gutTiming.chipStagger * made.length + gutTiming.chipHold)) {
      await digest(made, foods, meal);
    }
  }, [busy, digest, wait]);

  return { busy, chips, yours, feed };
}
