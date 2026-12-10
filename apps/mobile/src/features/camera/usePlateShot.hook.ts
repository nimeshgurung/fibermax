import { duration, timingConfig, usePrefersReducedMotion } from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { logMeal } from '@/shared/meals';
import type { Plate } from '@/shared/meals';
import { closeScreen } from '@/shared/navigation';

export type ShotStage = 'seeking' | 'found' | 'shot';

const FIND_AFTER = 1400;
const PEEL_SCALE = 1.25;
const PEEL_TILT = -8;
const DROP_SCALE = 0.4;
const DIMMED_PLATE = 0.35;

function useStage() {
  const [stage, setStage] = useState<ShotStage>('seeking');
  useEffect(() => {
    const timer = setTimeout(() => {
      setStage((current) => (current === 'seeking' ? 'found' : current));
    }, FIND_AFTER);
    return () => {
      clearTimeout(timer);
    };
  }, []);
  return [stage, setStage] as const;
}

type ShotPath = {
  startScale: number;
  dropDistance: number;
};

export function usePlateShot(plate: Plate, { startScale, dropDistance }: ShotPath) {
  const reduceMotion = usePrefersReducedMotion();
  const [stage, setStage] = useStage();
  const flash = useSharedValue(0);
  const plateOpacity = useSharedValue(1);
  const sticker = { opacity: useSharedValue(0), scale: useSharedValue(1) };
  const lift = { y: useSharedValue(0), tilt: useSharedValue(0) };

  const flashStyle = useAnimatedStyle(() => ({ opacity: flash.get() }));
  const plateStyle = useAnimatedStyle(() => ({ opacity: plateOpacity.get() }));
  const stickerStyle = useAnimatedStyle(() => ({
    opacity: sticker.opacity.get(),
    transform: [
      { translateY: lift.y.get() },
      { rotate: `${lift.tilt.get()}deg` },
      { scale: sticker.scale.get() },
    ],
  }));

  const shoot = () => {
    if (stage === 'shot') return;
    setStage('shot');
    const quick = timingConfig('quick', { reduceMotion });
    const peel = timingConfig('emphasized', { easing: 'overshoot', reduceMotion });
    const drop = timingConfig('long', { easing: 'accelerate', reduceMotion });
    flash.set(withSequence(withTiming(1, quick), withTiming(0, timingConfig('standard'))));
    plateOpacity.set(withDelay(duration.quick, withTiming(DIMMED_PLATE, quick)));
    sticker.opacity.set(withDelay(duration.quick, withTiming(1, quick)));
    sticker.scale.set(startScale);
    sticker.scale.set(
      withSequence(
        withDelay(duration.brief, withTiming(PEEL_SCALE, peel)),
        withTiming(DROP_SCALE, drop),
      ),
    );
    lift.tilt.set(withDelay(duration.brief, withTiming(PEEL_TILT, peel)));
    lift.y.set(withDelay(duration.travel, withTiming(dropDistance, drop)));
    setTimeout(
      () => {
        logMeal(plate.foods, plate.source);
        closeScreen();
      },
      reduceMotion ? duration.standard : duration.travel + duration.long,
    );
  };

  return { stage, shoot, flashStyle, plateStyle, stickerStyle };
}

export type PlateShot = ReturnType<typeof usePlateShot>;
