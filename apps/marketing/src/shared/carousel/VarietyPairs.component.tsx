import {
  familyColors,
  palettes,
  withAlpha,
  type PaletteName,
} from '@fibermax/design-system/tokens';
import { brandColors } from '../brand';
import { Microbe } from '../microbes';
import type { FoodItem } from './carousel.types';
import { FoodChip } from './FoodChip.component';

type VarietyPairsProps = { items: readonly FoodItem[]; palette: PaletteName; microbes: boolean };

export function VarietyPairs({ items, palette, microbes }: VarietyPairsProps) {
  const color = brandColors(1, palette);
  const { families, nonPlant } = familyColors(palettes[palette], 1);
  return (
    <div style={{ width: 960, display: 'flex', justifyContent: 'space-evenly' }}>
      {items.map((item, index) => {
        const swatch = families[item.family] ?? nonPlant;
        return (
          <div
            key={item.label}
            style={{
              width: 220,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <FoodChip item={item} palette={palette} size={150} />
            {microbes ? (
              <>
                <svg width={60} height={60} viewBox="0 0 24 24">
                  <path
                    d="M12 4v15M6 13l6 6 6-6"
                    fill="none"
                    stroke={withAlpha(color.ink, 0.3)}
                    strokeWidth={2.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <svg width={150} height={110} viewBox="-75 -55 150 110">
                  <Microbe
                    shape={index * 3 + 2}
                    x={0}
                    y={0}
                    angle={-20}
                    scale={4}
                    fill={swatch.microbe}
                    outline={swatch.microbeOutline}
                  />
                </svg>
              </>
            ) : null}
            <span style={{ fontSize: 38, fontWeight: 800, color: color.ink, textAlign: 'center' }}>
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
