import { withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { brandColors } from '../brand';
import { Card } from './Card.component';
import type { FoodItem } from './carousel.types';
import { FoodChip } from './FoodChip.component';
import { Grams } from './Grams.component';

type SwapCardsProps = { from: FoodItem; to: FoodItem; palette: PaletteName };

const column = { flexDirection: 'column', width: 390, padding: '40px 24px', gap: 18 } as const;

export function SwapCards({ from, to, palette }: SwapCardsProps) {
  const color = brandColors(1, palette);
  const label = { fontSize: 44, fontWeight: 800, textAlign: 'center', lineHeight: 1.1 } as const;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
      <Card style={{ ...column, opacity: 0.78 }}>
        <FoodChip item={from} palette={palette} size={150} />
        <span style={{ ...label, color: withAlpha(color.ink, 0.7) }}>{from.label}</span>
        <Grams grams={from.grams} size={76} colour={withAlpha(color.ink, 0.7)} />
      </Card>
      <svg width={84} height={84} viewBox="0 0 24 24">
        <path
          d="M4 12h14M13 6l6 6-6 6"
          fill="none"
          stroke={color.deep}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <Card style={column} ring={withAlpha(color.brand, 0.7)}>
        <FoodChip item={to} palette={palette} size={150} />
        <span style={{ ...label, color: color.ink }}>{to.label}</span>
        <Grams grams={to.grams} size={76} colour={color.deep} />
      </Card>
    </div>
  );
}
