import { useMemo } from 'react';
import { interpolateColor, useDerivedValue } from 'react-native-reanimated';
import type { DerivedValue, SharedValue } from 'react-native-reanimated';
import { createTheme, useTheme } from '../../theme';
import type { ColorRoles } from '../../theme';
import { moodStops } from './mood-stops.utils';

const stops = moodStops();

export function useMoodColor(
  progress: SharedValue<number>,
  role: keyof ColorRoles,
): DerivedValue<string> {
  const { palette } = useTheme();
  const colors = useMemo(
    () => stops.map((stop) => createTheme(palette.name, stop).color[role]),
    [palette.name, role],
  );
  return useDerivedValue(() => interpolateColor(progress.get(), stops, colors));
}
