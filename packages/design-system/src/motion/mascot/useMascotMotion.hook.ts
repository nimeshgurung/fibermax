import { useCallback, useEffect } from 'react';
import {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { approachConfig } from '../config';
import { usePrefersReducedMotion } from '../reduced-motion';
import { chewBeats, mascotKick, mascotTransformOrigin } from './mascot.motion';
import { hopArc, hopShadow, mascotScale } from './mascot.utils';
import { useMascotRig } from './useMascotRig.hook';

const BREATH_RATE = 2;
const BREATH_RATE_TIRED = 1.3;

function useBreathPhase(tired: boolean, reduceMotion: boolean): SharedValue<number> {
  const phase = useSharedValue(0);
  const rate = reduceMotion ? 0 : tired ? BREATH_RATE_TIRED : BREATH_RATE;
  useFrameCallback((frame) => {
    phase.set((frame.timestamp / 1000) * rate);
  });
  return phase;
}

function useHop(
  reduceMotion: boolean,
  kick: (impulse: number, delayMs?: number) => void,
  height: SharedValue<number>,
) {
  const hop = useCallback(
    (...launchVelocities: number[]) => {
      if (reduceMotion || height.get() > 0) return;
      let landingAt = 0;
      const arcs = launchVelocities.flatMap((velocity) => {
        const { peak, riseMs } = hopArc(velocity);
        landingAt += riseMs * 2;
        kick(mascotKick.landing, landingAt);
        const config = { duration: riseMs, reduceMotion: ReduceMotion.Never };
        return [
          withTiming(peak, { ...config, easing: Easing.out(Easing.quad) }),
          withTiming(0, { ...config, easing: Easing.in(Easing.quad) }),
        ];
      });
      height.set(withSequence(...arcs));
    },
    [height, kick, reduceMotion],
  );

  return { hop };
}

type MascotMotionOptions = {
  tired?: boolean;
  pose?: number;
  blinking?: boolean;
  tilt?: number;
  loudness?: SharedValue<number>;
  hopHeight?: SharedValue<number>;
};

const LOUDNESS_STRETCH = 0.03;

function useTilt(target: number) {
  const tilt = useSharedValue(target);
  useEffect(() => {
    tilt.set(withTiming(target, approachConfig('brisk')));
  }, [target, tilt]);
  return tilt;
}

export function useMascotMotion({
  tired = false,
  pose = 0,
  blinking = false,
  tilt: leaning = 0,
  loudness,
  hopHeight,
}: MascotMotionOptions = {}) {
  const reduceMotion = usePrefersReducedMotion();
  const phase = useBreathPhase(tired, reduceMotion);
  const ownHeight = useSharedValue(0);
  const height = hopHeight ?? ownHeight;
  const { state: rig, kick, munch } = useMascotRig({ pose, blinking, height, reduceMotion });
  const { hop } = useHop(reduceMotion, kick, height);
  const tilt = useTilt(leaning);

  const style = useAnimatedStyle(() => {
    const { scaleX, scaleY } = mascotScale(phase.get(), rig.get().squash);
    return {
      transformOrigin: mascotTransformOrigin,
      transform: [
        { translateY: -height.get() },
        { rotate: `${tilt.get()}deg` },
        { scaleX },
        { scaleY: scaleY + (loudness?.get() ?? 0) * LOUDNESS_STRETCH },
      ],
    };
  });

  const shadowStyle = useAnimatedStyle(() => {
    const shadow = hopShadow(height.get());
    return { opacity: shadow.opacity, transform: [{ scale: shadow.scale }] };
  });

  const chew = useCallback(() => {
    for (const beat of chewBeats) kick(beat.kick, beat.at);
  }, [kick]);

  return { style, shadowStyle, kick, hop, chew, munch, rig };
}
