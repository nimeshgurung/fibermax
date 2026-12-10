import {
  familyColors,
  fixedColors,
  palettes,
  withAlpha,
  type PaletteName,
} from '@fibermax/design-system/tokens';
import { FoodGlyphArt } from './FoodGlyphArt.component';
import { foodGlyphs, type FoodGlyphName } from './food-glyphs.data';

type FoodChipProps = {
  item: { food: FoodGlyphName; family: number };
  palette: PaletteName;
  size: number;
};

export function FoodChip({ item, palette, size }: FoodChipProps) {
  const { families, nonPlant } = familyColors(palettes[palette], 1);
  const swatch = families[item.family] ?? nonPlant;
  return (
    <svg width={size} height={size} viewBox="-60 -60 120 128" style={{ overflow: 'visible' }}>
      <circle cy={6} r={56} fill={withAlpha(fixedColors.black, 0.12)} />
      <circle r={56} fill={fixedColors.white} />
      <circle r={48} fill={swatch.chip} />
      <FoodGlyphArt
        glyph={foodGlyphs[item.food]}
        ink={fixedColors.white}
        cut={swatch.chip}
        scale={0.72}
      />
    </svg>
  );
}
