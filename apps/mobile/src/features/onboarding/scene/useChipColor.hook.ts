import type { TallyFood, Tweak } from '@fibermax/api-contract';
import { useTheme } from '@fibermax/design-system';
import { foodChipColour, foodKind, kindChipColour, tweakKind } from '../food-kinds.utils';

export function useFoodColor(food: TallyFood | undefined): string {
  const { palette } = useTheme();
  return foodChipColour(palette, food ? foodKind(food) : -1);
}

export function useCardColor(tweak: Tweak): string {
  const { palette } = useTheme();
  return kindChipColour(palette, tweakKind(tweak));
}
