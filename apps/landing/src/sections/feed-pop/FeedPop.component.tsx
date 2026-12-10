import { Wordmark } from '../../shared/brand';
import { appUrl } from '../../shared/links';
import type { PhoneProps } from '../../shared/phone';
import { Decals } from './Decals.component';
import { FeedButton } from './FeedButton.component';
import { FoodStickers } from './FoodStickers.component';
import { headlineFor } from './feed-pop.data';
import { useFeeding } from './useFeeding.hook';
import './feed-pop.styles.css';

export function FeedPop(phone: PhoneProps) {
  const { fed, meals, full, feeding, burst, plants, feed } = useFeeding(phone);
  const [first, second] = headlineFor(meals, full);
  const feedButton = (
    <FeedButton
      feeding={feeding}
      burst={burst}
      onFeed={() => {
        feed('speak');
      }}
    />
  );

  return (
    <div className={full ? 'fp full' : 'fp'}>
      <header className="fp-top">
        <Wordmark />
        <a className="fp-get" href={appUrl}>
          Get FiberMax
        </a>
      </header>
      <section className="fp-hero">
        <h1 key={second}>
          <span>{first}</span> <mark>{second}</mark>
        </h1>
        <p className="fp-sub">Tell him what you ate. Watch his microbes wake up.</p>
        <div className="fp-actions">
          {full ? (
            <a className="fp-feed" href={appUrl}>
              Get FiberMax
            </a>
          ) : (
            feedButton
          )}
          <button
            type="button"
            className="fp-snap"
            disabled={feeding}
            onClick={() => {
              feed('photo');
            }}
          >
            or snap a plate
          </button>
        </div>
        <p className="fp-score">
          <b key={`m${String(meals)}`}>{meals}</b> meals ·{' '}
          <b key={`p${String(plants)}`}>{plants}</b> plants
        </p>
      </section>
      <Decals fed={meals > 0} />
      <FoodStickers fed={fed} />
    </div>
  );
}
