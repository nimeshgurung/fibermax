import { moodColors, useTheme } from '@fibermax/design-system';
import { useMemo } from 'react';

export function useFedColors() {
  const { palette } = useTheme();
  return useMemo(() => moodColors(palette, 1), [palette]);
}
