import type { PaletteName } from '@fibermax/design-system/tokens';
import { FoodChip, type FoodGlyphName } from '../../shared/food';

type HeldProps = { food: FoodGlyphName; family: number; palette: PaletteName; size: number };

export function Held({ food, family, palette, size }: HeldProps) {
  return (
    <g transform={`translate(${-size / 2} ${-size / 2})`}>
      <FoodChip item={{ food, family }} palette={palette} size={size} />
    </g>
  );
}
