import { decals, decalView } from './feed-pop.data';
import { useDrag } from './useDrag.hook';
import './stickers.styles.css';
import './peel.styles.css';

const still = { x: 0, y: 0 };

export function Decals({ fed }: { fed: boolean }) {
  const { moved, held, grab } = useDrag();
  return decals.map((decal, index) => {
    const view = decalView(decal, { fed, held, offset: moved[decal.id] ?? still });
    return (
      <div
        key={decal.id}
        className={view.className}
        style={{ ...view.vars, '--n': index } as React.CSSProperties}
        onPointerDown={grab(decal.id)}
        aria-hidden="true"
      >
        {view.text ?? <img src={`/mascot/${view.pose}.webp`} alt="" draggable={false} />}
      </div>
    );
  });
}
