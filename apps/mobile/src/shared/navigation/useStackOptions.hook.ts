import { useTheme } from '@fibermax/design-system';
import type { NativeStackNavigationOptions } from 'expo-router';

export function useStackOptions(
  preset: NativeStackNavigationOptions,
): NativeStackNavigationOptions {
  const { scheme } = useTheme();
  return { ...preset, statusBarStyle: scheme === 'dark' ? 'light' : 'dark' };
}
