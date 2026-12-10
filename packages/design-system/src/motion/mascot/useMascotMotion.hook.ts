import { useCallback, useEffect, useRef } from 'react';
import {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { approachConfig, springConfig } from '../config';
import { usePrefersReducedMotion } from '../reduced-motion';
import { chewBeats, mascotKick, mascotTransformOrigin } from './mascot.motion';
import { hopArc, hopShadow, mascotScale } from './mascot.utils';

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

function useSquash(reduceMotion: boolean) {
  const first = useSharedValue(0);
  const second = useSharedValue(0);
  const third = useSharedValue(0);
  const nextVoiceRef = useRef(0);

  const kick = useCallback(
    (impulse: number, delayMs = 0) => {
      if (reduceMotion) return;
      const voices = [first, second, third];
      const voice = voices[nextVoiceRef.current % voices.length];
      nextVoiceRef.current += 1;
      voice?.set(withDelay(delayMs, withSpring(0, springConfig('squash', { velocity: impulse }))));
    },
    [first, reduceMotion, second, third],
  );

  return { voices: [first, second, third] as const, kick };
}

function useHop(
  reduceMotion: boolean,
  kick: (impulse: number, delayMs?: number) => void,
  external: SharedValue<number> | undefined,
) {
  const own = useSharedValue(0);
  const height = external ?? own;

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

  return { height, hop };
}

type MascotMotionOptions = {
  tired?: boolean;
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
  tilt: leaning = 0,
  loudness,
  hopHeight,
}: MascotMotionOptions = {}) {
  const reduceMotion = usePrefersReducedMotion();
  const phase = useBreathPhase(tired, reduceMotion);
  const { voices, kick } = useSquash(reduceMotion);
  const { height, hop } = useHop(reduceMotion, kick, hopHeight);
  const [first, second, third] = voices;
  const tilt = useTilt(leaning);

  const style = useAnimatedStyle(() => {
    const { scaleX, scaleY } = mascotScale(phase.get(), first.get() + second.get() + third.get());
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

  return { style, shadowStyle, kick, hop, chew };
}
