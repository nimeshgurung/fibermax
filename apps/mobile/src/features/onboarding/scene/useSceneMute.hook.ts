import { moodColors, useTheme } from '@fibermax/design-system';

export function useSceneMute(): string {
  const { palette, progress } = useTheme();
  return moodColors(palette, progress).mute;
}
