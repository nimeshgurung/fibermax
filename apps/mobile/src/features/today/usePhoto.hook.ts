import { feedingBeats, lensBeats } from '@fibermax/design-system';
import { useCallback, useRef, useState } from 'react';
import type { Plate } from '@/shared/meals';
import type { StickerPose } from './LensSticker.component';
import type { LensStage } from './PlateLens.component';
import { lensMeasure as lens } from './today-scene.constants';
import { wait } from './useFeeding.hook';
import { chipOverPhoto, useLensChips } from './useLensChips.hook';
import { useLensSticker } from './useLensSticker.hook';
import type { TodayRun } from './useTodayRun.hook';

const SNAP_KICK = 1.2;
const FRAME_HINT = 'Fit your plate in the frame';
const FOUND_HINT = 'Got it. Tap the shutter.';

function shotPose(plate: Plate): StickerPose {
  const [gx, gy, share] = plate.circle;
  return {
    x: lens.left + lens.imageLeft + lens.image / 2 + (gx - 0.5) * lens.image,
    y: lens.top + lens.image / 2 + (gy - 0.5) * lens.image,
    d: share * 2 * lens.image,
    r: 0,
    bw: 0,
  };
}

function liftedPose(from: StickerPose): StickerPose {
  return {
    x: from.x,
    y: from.y - lens.lift,
    d: from.d * lens.liftGrow,
    r: lens.liftTurn,
    bw: lens.liftRing,
  };
}

function useDevelop(run: TodayRun, setStage: (stage: LensStage) => void) {
  const sticker = useLensSticker();
  const chips = useLensChips();
  const { chipFill } = run.feeding;
  const { fly } = sticker;
  const { add, lineUp } = chips;
  const develop = useCallback(
    async (shot: Plate, live: () => boolean) => {
      const from = shotPose(shot);
      const lifted = liftedPose(from);
      setStage('shot');
      await fly({ from, to: lifted, arc: 0, curve: 'lift' }, lensBeats.lift);
      for (const [index, food] of shot.foods.entries()) {
        if (!live()) return false;
        add({
          key: `chip-${index}`,
          food,
          fill: chipFill(food),
          at: chipOverPhoto(shot, index, from),
        });
        await wait(feedingBeats.chipBeat);
      }
      await wait(lensBeats.chipsHold);
      setStage('closed');
      void fly({ from: lifted, to: lens.park, arc: 0, curve: 'swing' }, lensBeats.park);
      lineUp();
      await wait(lensBeats.park);
      return live();
    },
    [add, chipFill, fly, lineUp, setStage],
  );
  return { sticker, chips, develop };
}

export function usePhoto(run: TodayRun) {
  const [stage, setStage] = useState<LensStage>('closed');
  const [hint, setHint] = useState('');
  const [flashes, setFlashes] = useState(0);
  const [plate, setPlate] = useState<Plate>(run.meals.nextPlate);
  const snapRef = useRef<(() => void) | null>(null);
  const turnRef = useRef(0);
  const { sticker, chips, develop } = useDevelop(run, setStage);
  const { setPhase, setOverride, maxRef, eat, meals } = run;

  const cancel = useCallback(() => {
    turnRef.current += 1;
    snapRef.current = null;
    setStage('closed');
    setHint('');
    setPhase('home');
    setOverride(null);
  }, [setOverride, setPhase]);

  const aim = useCallback((live: () => boolean) => {
    setStage('open');
    setTimeout(() => {
      if (live() && snapRef.current) setStage('seek');
    }, lensBeats.seek);
    setTimeout(() => {
      if (!live() || !snapRef.current) return;
      setStage('found');
      setHint(FOUND_HINT);
    }, lensBeats.found);
    return new Promise<void>((resolve) => {
      snapRef.current = resolve;
    });
  }, []);

  const start = useCallback(async () => {
    turnRef.current += 1;
    const turn = turnRef.current;
    const live = () => turn === turnRef.current;
    const shot = meals.nextPlate;
    setPlate(shot);
    chips.reset();
    setPhase('lens');
    setOverride('listen');
    setHint(FRAME_HINT);
    await wait(lensBeats.hint);
    if (!live()) return;
    await aim(live);
    if (!live()) return;
    snapRef.current = null;
    setPhase('eat');
    maxRef.current?.kick(SNAP_KICK);
    setFlashes((count) => count + 1);
    setHint('');
    await wait(lensBeats.flashHold);
    if (!(await develop(shot, live))) return;
    const sources = await chips.sources(shot.foods);
    sticker.setLanding(true);
    await eat(sources, shot.source);
    chips.reset();
    await sticker.land();
  }, [aim, chips, develop, eat, maxRef, meals.nextPlate, setOverride, setPhase, sticker]);

  const snap = useCallback(() => {
    snapRef.current?.();
  }, []);

  return { stage, hint, flashes, plate, chips, sticker, start, snap, cancel };
}
