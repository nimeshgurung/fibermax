import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { defaultPaletteName } from '../tokens';
import type { PaletteName } from '../tokens';
import { createTheme } from './create-theme.utils';
import { ThemeContext } from './theme.context';

type ThemeProviderProps = {
  children: ReactNode;
  initialPalette?: PaletteName;
  initialProgress?: number;
};

export function ThemeProvider({
  children,
  initialPalette = defaultPaletteName,
  initialProgress = 0,
}: ThemeProviderProps) {
  const [paletteName, setPaletteName] = useState(initialPalette);
  const [progress, setProgress] = useState(initialProgress);
  const controls = useMemo(
    () => ({
      theme: createTheme(paletteName, progress),
      setPalette: setPaletteName,
      setProgress,
    }),
    [paletteName, progress],
  );
  return <ThemeContext value={controls}>{children}</ThemeContext>;
}
