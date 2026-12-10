import { mix, useTheme, withAlpha } from '@fibermax/design-system';
import { useMemo } from 'react';

const NUMBER_SHARE = 0.62;

export function usePlanInk() {
  const theme = useTheme();
  return useMemo(() => {
    const { color } = theme;
    return {
      ...color,
      number: mix(color.ink, color.deep, NUMBER_SHARE),
      card: color.surfaceRaised,
      tinted: (tone: string, share: number) => mix(color.surfaceRaised, tone, share),
      fade: (tone: string, alpha: number) => withAlpha(tone, alpha),
      theme,
    };
  }, [theme]);
}

export type PlanInk = ReturnType<typeof usePlanInk>;
