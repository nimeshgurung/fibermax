import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { defaultPaletteName } from '../tokens';
import type { PaletteName } from '../tokens';
import { createTheme } from './create-theme.utils';
import { ThemeContext } from './theme.context';
import type { ColorSchemePreference } from './theme.types';

type ThemeProviderProps = {
  children: ReactNode;
  initialPalette?: PaletteName;
  initialProgress?: number;
  initialSchemePreference?: ColorSchemePreference;
};

export function ThemeProvider({
  children,
  initialPalette = defaultPaletteName,
  initialProgress = 0,
  initialSchemePreference = 'system',
}: ThemeProviderProps) {
  const systemScheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [paletteName, setPaletteName] = useState(initialPalette);
  const [progress, setProgress] = useState(initialProgress);
  const [schemePreference, setSchemePreference] = useState(initialSchemePreference);
  const scheme = schemePreference === 'system' ? systemScheme : schemePreference;
  const controls = useMemo(
    () => ({
      theme: createTheme(paletteName, progress, scheme),
      schemePreference,
      setPalette: setPaletteName,
      setProgress,
      setSchemePreference,
    }),
    [paletteName, progress, scheme, schemePreference],
  );
  return <ThemeContext value={controls}>{children}</ThemeContext>;
}
