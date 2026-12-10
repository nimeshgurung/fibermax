import { ButtonIcon } from './ButtonIcon.component';
import { BURST } from './feed-pop.data';

const burstVars = (x: number, y: number, index: number) =>
  ({ '--x': `${String(x)}px`, '--y': `${String(y)}px`, '--n': index }) as React.CSSProperties;

type FeedButtonProps = { feeding: boolean; burst: number; onFeed: () => void };

export function FeedButton({ feeding, burst, onFeed }: FeedButtonProps) {
  return (
    <button type="button" className="fp-feed" disabled={feeding} onClick={onFeed}>
      <ButtonIcon name="mic" />
      {feeding ? 'Munching…' : 'Feed Max'}
      <span className="fp-burst" key={burst} aria-hidden="true">
        {burst > 0 &&
          BURST.map(([x, y], index) => (
            <i key={`${String(x)}-${String(y)}`} style={burstVars(x, y, index)} />
          ))}
      </span>
    </button>
  );
}
