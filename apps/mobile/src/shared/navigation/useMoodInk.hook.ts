import { moodColors, useTheme } from '@fibermax/design-system';
import { useMemo } from 'react';

export function useMoodInk() {
  const { palette, progress } = useTheme();
  return useMemo(() => moodColors(palette, progress), [palette, progress]);
}
