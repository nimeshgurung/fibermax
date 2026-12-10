import { useCallback, useEffect, useRef } from 'react';
import {
  Easing,
  ReduceMotion,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { ambientDuration } from '../../tokens';
import { springConfig, timingConfig } from '../config';
import { usePrefersReducedMotion } from '../reduced-motion';
import { chewBeats, mascotKick, mascotTransformOrigin } from './mascot.motion';
import { hopArc, hopShadow, mascotScale } from './mascot.utils';

const FULL_TURN = Math.PI * 2;

function useBreathPhase(tired: boolean, reduceMotion: boolean): SharedValue<number> {
  const phase = useSharedValue(0);
  useEffect(() => {
    phase.set(0);
    if (!reduceMotion) {
      const period = ambientDuration[tired ? 'breatheTired' : 'breathe'];
      phase.set(withRepeat(withTiming(FULL_TURN, timingConfig(period, { easing: 'linear' })), -1));
    }
    return () => {
      cancelAnimation(phase);
    };
  }, [phase, reduceMotion, tired]);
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

function useHop(reduceMotion: boolean, kick: (impulse: number, delayMs?: number) => void) {
  const height = useSharedValue(0);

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

export function useMascotMotion({ tired = false }: { tired?: boolean } = {}) {
  const reduceMotion = usePrefersReducedMotion();
  const phase = useBreathPhase(tired, reduceMotion);
  const { voices, kick } = useSquash(reduceMotion);
  const { height, hop } = useHop(reduceMotion, kick);
  const [first, second, third] = voices;

  const style = useAnimatedStyle(() => {
    const { scaleX, scaleY } = mascotScale(phase.get(), first.get() + second.get() + third.get());
    return {
      transformOrigin: mascotTransformOrigin,
      transform: [{ translateY: -height.get() }, { scaleX }, { scaleY }],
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
