import { foodClass, foodPic, foodSpot } from './feed-pop.data';
import type { Fed } from './feed-pop.data';
import './stickers.styles.css';
import './peel.styles.css';
import './food-pics.styles.css';

function FoodPic({ name }: { name: string }) {
  const src = foodPic(name);
  return src ? <img src={src} alt="" /> : null;
}

export function FoodStickers({ fed }: { fed: readonly Fed[] }) {
  return (
    <ol className="fp-food" aria-live="polite" aria-label="What Max ate">
      {fed.map((item) => (
        <li key={item.id} className={foodClass(item)} style={foodSpot(item) as React.CSSProperties}>
          <FoodPic name={item.name} />
          <p className="fp-tag">
            <b>{item.name}</b>
            {foodPic(item.name) ? null : <span>{item.plant ? '+1 plant' : 'meh'}</span>}
          </p>
        </li>
      ))}
    </ol>
  );
}
