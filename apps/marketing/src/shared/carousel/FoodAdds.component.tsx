import type { PaletteName } from '@fibermax/design-system/tokens';
import { brandColors } from '../brand';
import { Card } from './Card.component';
import type { FoodItem } from './carousel.types';
import { FoodChip } from './FoodChip.component';
import { Grams } from './Grams.component';

type FoodAddsProps = { items: readonly FoodItem[]; palette: PaletteName };

export function FoodAdds({ items, palette }: FoodAddsProps) {
  const color = brandColors(1, palette);
  return (
    <div style={{ width: 920, display: 'flex', flexDirection: 'column', gap: 28 }}>
      {items.map((item) => (
        <Card key={item.label}>
          <FoodChip item={item} palette={palette} size={128} />
          <span style={{ flex: 1, fontSize: 50, fontWeight: 800, color: color.ink }}>
            {item.label}
          </span>
          <Grams grams={item.grams} size={72} sign colour={color.deep} />
        </Card>
      ))}
    </div>
  );
}
