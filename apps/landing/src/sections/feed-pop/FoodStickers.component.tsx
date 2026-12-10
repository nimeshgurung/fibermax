import { foodClass } from './feed-pop.data';
import type { Fed } from './feed-pop.data';
import './stickers.styles.css';

function FoodList({ fed }: { fed: readonly Fed[] }) {
  return (
    <ol>
      {fed.map((item) => (
        <li key={item.id} className={foodClass(item)}>
          <b>{item.name}</b>
          <span>{item.plant ? '+1 plant' : 'meh'}</span>
        </li>
      ))}
    </ol>
  );
}

export function FoodStickers({ fed }: { fed: readonly Fed[] }) {
  return (
    <section className="fp-food" aria-live="polite" aria-label="What Max ate">
      {fed.length === 0 ? (
        <p className="fp-empty">Nothing yet. He’s staring at you.</p>
      ) : (
        <FoodList fed={fed} />
      )}
    </section>
  );
}
