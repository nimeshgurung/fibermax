import { timingConfig } from '@fibermax/design-system';
import type { EasingToken } from '@fibermax/design-system';
import { useEffect } from 'react';
import { useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { useScene } from './scene.context';

type RevealTiming = {
  fadeIn: number;
  moveIn: number;
  easing: EasingToken;
  out: number;
  delay?: number;
};

export function useReveal(on: boolean, timing: RevealTiming) {
  const { still } = useScene();
  const fade = useSharedValue(0);
  const move = useSharedValue(0);
  const { fadeIn, moveIn, easing, out, delay = 0 } = timing;

  useEffect(() => {
    const target = on ? 1 : 0;
    const wait = on ? delay : 0;
    const fadeConfig = timingConfig(on ? fadeIn : out, { easing: 'cssEase', reduceMotion: still });
    const moveConfig = timingConfig(on ? moveIn : out, {
      easing: on ? easing : 'cssEase',
      reduceMotion: still,
    });
    fade.set(withDelay(wait, withTiming(target, fadeConfig)));
    move.set(withDelay(wait, withTiming(target, moveConfig)));
  }, [delay, easing, fade, fadeIn, move, moveIn, on, out, still]);

  return { fade, move };
}
