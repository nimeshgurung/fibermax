import { familyColors, fixedColors, palettes, withAlpha } from '@fibermax/design-system/tokens';
import { brandColors } from '../../shared/brand';
import type { Food } from './foods.data';
import { FoodGlyphArt, foodGlyphs } from '../../shared/food';
import { stage, storyPalette } from './stage.constants';

const { families: swatches, nonPlant } = familyColors(palettes[storyPalette], 1);
const shadow = withAlpha(brandColors(1, storyPalette).ink, 0.2);
const glyphScale = 0.78;

type StickerProps = {
  food: Food;
  x: number;
  y: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
};

export function Sticker({ food, x, y, rotation, scaleX, scaleY }: StickerProps) {
  const [glyphName, family] = food;
  const swatch = swatches[family] ?? nonPlant;
  const fill = swatch.chip;
  const glow = swatch.microbe;
  const radius = stage.stickerRadius;
  return (
    <g transform={`translate(${x} ${y}) scale(${scaleX} ${scaleY}) rotate(${rotation})`}>
      <circle cx={0} cy={7} r={radius} fill={shadow} />
      <circle r={radius} fill={fixedColors.white} />
      <circle r={radius - 8} fill={fill} />
      <path
        d={`M${-radius * 0.62} ${-radius * 0.12} A${radius * 0.66} ${radius * 0.66} 0 0 1 ${radius * 0.1} ${-radius * 0.64}`}
        fill="none"
        stroke={withAlpha(glow, 0.9)}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <FoodGlyphArt
        glyph={foodGlyphs[glyphName]}
        ink={fixedColors.white}
        cut={fill}
        scale={glyphScale}
      />
    </g>
  );
}
