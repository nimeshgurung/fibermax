import { fixedColors, foodSwatch, mix, useTheme, withAlpha } from '@fibermax/design-system';
import { useMemo } from 'react';

const NUMBER_DEPTH = 0.38;
const TILE_WASH = 0.84;

export function useChallengeInk() {
  const theme = useTheme();
  return useMemo(() => {
    const { color, family } = theme;
    const chip = (kind: number) => foodSwatch(family, kind).chip;
    return {
      theme,
      ink: color.ink,
      mute: color.mute,
      deep: color.deep,
      brand: color.brand,
      tint: color.tint,
      soft: color.soft,
      sky: color.sky,
      white: fixedColors.white,
      number: mix(color.deep, color.ink, NUMBER_DEPTH),
      deepWash: mix(color.deep, fixedColors.white, 1 - 0.14),
      brandWash: mix(color.brand, fixedColors.white, 1 - 0.16),
      faint: withAlpha(color.ink, 0.07),
      chip,
      tileWash: (kind: number) => mix(chip(kind), fixedColors.white, TILE_WASH),
      shadow: (alpha: number) => withAlpha(color.ink, alpha),
    };
  }, [theme]);
}
