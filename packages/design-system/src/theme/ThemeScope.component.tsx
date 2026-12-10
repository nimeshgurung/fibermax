import { useMemo } from 'react';
import type { ReactNode } from 'react';
import type { ColorScheme } from '../tokens';
import { createTheme } from './create-theme.utils';
import { ThemeContext } from './theme.context';
import { useThemeControls } from './useTheme.hook';

type ThemeScopeProps = {
  progress?: number;
  scheme?: ColorScheme;
  children: ReactNode;
};

export function ThemeScope({ progress, scheme, children }: ThemeScopeProps) {
  const controls = useThemeControls();
  const { palette } = controls.theme;
  const scopedProgress = progress ?? controls.theme.progress;
  const scopedScheme = scheme ?? controls.theme.scheme;
  const scoped = useMemo(
    () => ({ ...controls, theme: createTheme(palette.name, scopedProgress, scopedScheme) }),
    [controls, palette.name, scopedProgress, scopedScheme],
  );
  return <ThemeContext value={scoped}>{children}</ThemeContext>;
}
