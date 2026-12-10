import { plateSpot } from './feed-pop.data';
import type { Plate } from './feed-pop.data';
import './stickers.styles.css';

export function PlateStickers({ plates }: { plates: readonly Plate[] }) {
  return plates.map((plate) => (
    <span
      key={plate.id}
      className="fp-plate"
      data-from={[plate.from.left, plate.from.top, plate.from.width].join(',')}
      style={plateSpot(plate) as React.CSSProperties}
    >
      <img src={plate.src} alt="A snapped plate" />
    </span>
  ));
}
