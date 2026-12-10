import { foodClass, foodSpot } from './feed-pop.data';
import type { Fed } from './feed-pop.data';
import './stickers.styles.css';
import './peel.styles.css';

export function FoodStickers({ fed }: { fed: readonly Fed[] }) {
  return (
    <ol className="fp-food" aria-live="polite" aria-label="What Max ate">
      {fed.map((item) => (
        <li key={item.id} className={foodClass(item)} style={foodSpot(item) as React.CSSProperties}>
          <b>{item.name}</b>
          <span>{item.plant ? '+1 plant' : 'meh'}</span>
        </li>
      ))}
    </ol>
  );
}
