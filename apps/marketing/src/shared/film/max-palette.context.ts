import { createContext, use } from 'react';
import type { PaletteName } from '@fibermax/design-system/tokens';

export const MaxPaletteContext = createContext<PaletteName>('calmBlue');

export function useMaxPalette(): PaletteName {
  return use(MaxPaletteContext);
}
