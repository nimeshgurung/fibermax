import { plateSpot } from './feed-pop.data';
import type { Plate } from './feed-pop.data';
import './stickers.styles.css';

export function PlateStickers({ plates }: { plates: readonly Plate[] }) {
  return plates.map((plate) => (
    <img
      key={plate.id}
      className="fp-plate"
      src={plate.src}
      alt="A snapped plate"
      style={plateSpot(plate) as React.CSSProperties}
    />
  ));
}
