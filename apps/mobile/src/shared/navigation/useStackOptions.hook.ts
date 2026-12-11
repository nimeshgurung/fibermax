import { useTheme } from '@fibermax/design-system';
import type { NativeStackNavigationOptions } from 'expo-router';
import { screensDrawStatusBar } from './status-bar.constants';

export function useStackOptions(
  preset: NativeStackNavigationOptions,
): NativeStackNavigationOptions {
  const { scheme } = useTheme();
  if (!screensDrawStatusBar) return preset;
  return { ...preset, statusBarStyle: scheme === 'dark' ? 'light' : 'dark' };
}
