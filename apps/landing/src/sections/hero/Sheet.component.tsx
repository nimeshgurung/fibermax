import { appUrl } from '../../shared/links';
import { goalGrams } from './hero.data';
import type { Bind } from './useScene.hook';

type SheetProps = {
  bind: Bind;
  goal: boolean;
  onFeed: () => void;
};

const SQUIGGLE = `M5,11 q7,-9 14,0${' t14,0'.repeat(23)}`;

export function Sheet({ bind, goal, onFeed }: SheetProps) {
  return (
    <section className="sheet" aria-label="Today">
      <div className="grab">
        <i className="handle" />
        <div className="head">
          <p className="meta">
            <b>Today</b>
            <span ref={bind('plants')}>0 plants</span>
          </p>
          <p className="num">
            <output ref={bind('grams')}>0</output>
            <span>g of {goalGrams} g fibre</span>
          </p>
        </div>
        <div className="prog">
          <svg className="squiggle" viewBox="0 0 346 22" aria-hidden="true">
            <defs>
              <linearGradient id="squiggle-fill">
                <stop offset="0" className="from" />
                <stop offset="1" className="to" />
              </linearGradient>
            </defs>
            <path className="track" d={SQUIGGLE} />
            <path className="fill" ref={bind('progress')} pathLength={100} d={SQUIGGLE} />
          </svg>
        </div>
      </div>
      <div className="feed-row">
        <button type="button" className="feed" ref={bind('feed')} onClick={onFeed}>
          Feed Max
        </button>
        {goal ? (
          <a className="try" href={appUrl}>
            Try FiberMax
          </a>
        ) : null}
      </div>
      <p className="fine">
        Each press feeds Max one plant food. Fibre figures are estimates. Not medical advice.
      </p>
    </section>
  );
}
