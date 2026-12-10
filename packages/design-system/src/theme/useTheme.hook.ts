import { use } from 'react';
import { ThemeContext } from './theme.context';
import type { Theme, ThemeControls } from './theme.types';

export function useThemeControls(): ThemeControls {
  const controls = use(ThemeContext);
  if (!controls) throw new Error('useTheme needs a ThemeProvider above it.');
  return controls;
}

export function useTheme(): Theme {
  return useThemeControls().theme;
}
