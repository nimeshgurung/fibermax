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

const BREATH = { tired: 1.3, calm: 1.6, range: 0.8 } as const;
const BOB = { from: 0.4, lift: 5 } as const;

function useBreathPhase(rate: number): SharedValue<number> {
  const phase = useSharedValue(0);
  const pace = useSharedValue(rate);
  useEffect(() => {
    pace.set(rate);
  }, [pace, rate]);
  useFrameCallback((frame) => {
    const dt = (frame.timeSincePreviousFrame ?? 16) / 1000;
    phase.set(phase.get() + dt * pace.get());
  });
  return phase;
}

function bobLift(phase: number, bubbly: number) {
  'worklet';
  return BOB.lift * bubbly * (0.5 + 0.5 * Math.sin(phase));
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
  energy?: number;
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
  energy = 0.5,
  blinking = false,
  tilt: leaning = 0,
  loudness,
  hopHeight,
}: MascotMotionOptions = {}) {
  const reduceMotion = usePrefersReducedMotion();
  const calm = tired || reduceMotion;
  const breathRate = tired ? BREATH.tired : BREATH.calm + BREATH.range * energy;
  const phase = useBreathPhase(reduceMotion ? 0 : breathRate);
  const bubbly = calm ? 0 : Math.max(0, energy - BOB.from) / (1 - BOB.from);
  const ownHeight = useSharedValue(0);
  const height = hopHeight ?? ownHeight;
  const {
    state: rig,
    kick,
    munch,
  } = useMascotRig({ pose, energy, blinking, height, reduceMotion });
  const { hop } = useHop(reduceMotion, kick, height);
  const tilt = useTilt(leaning);

  const style = useAnimatedStyle(() => {
    const { scaleX, scaleY } = mascotScale(phase.get(), rig.get().squash);
    return {
      transformOrigin: mascotTransformOrigin,
      transform: [
        { translateY: -height.get() - bobLift(phase.get(), bubbly) },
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
