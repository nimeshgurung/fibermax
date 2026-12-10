import { hsl, lerp, moodColors, useTheme } from '@fibermax/design-system';
import { useMemo } from 'react';

const DAY_MOOD_EASING = 0.62;

export function useSceneInk() {
  const { palette, progress } = useTheme();
  return useMemo(() => {
    const mood = moodColors(palette, progress);
    const dayFill = (grams: number, goal: number) => {
      const share = Math.min(1, Math.max(0, grams / Math.max(1, goal))) ** DAY_MOOD_EASING;
      return hsl(palette.hue, lerp(10, 76, share), lerp(82, 67, share));
    };
    return { ...mood, dayFill };
  }, [palette, progress]);
}

export type SceneInk = ReturnType<typeof useSceneInk>;
