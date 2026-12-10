import { Wordmark } from '../../shared/brand';
import { ButtonIcon } from './ButtonIcon.component';
import type { PhoneProps } from '../../shared/phone';
import { Decals } from './Decals.component';
import { FeedButton } from './FeedButton.component';
import { FoodStickers } from './FoodStickers.component';
import { headlineFor } from './feed-pop.data';
import { PlateStickers } from './PlateStickers.component';
import { Swatches } from './Swatches.component';
import { useFeeding } from './useFeeding.hook';
import { useStickerLayout } from './useStickerLayout.hook';
import './feed-pop.styles.css';

export function FeedPop(phone: PhoneProps) {
  const { fed, plates, meals, full, feeding, burst, plants, feed, snap } = useFeeding(phone);
  const [first, second] = headlineFor(meals, full);
  useStickerLayout();

  return (
    <div className={full ? 'fp full' : 'fp'}>
      <header className="fp-top">
        <Wordmark />
        <Swatches onPaint={(index) => phone.controls?.paint(index)} />
      </header>
      <section className="fp-hero">
        <h1 key={second}>
          <span>{first}</span> <strong>{second}</strong>
        </h1>
        <p className="fp-sub">
          Tell Max what you ate. He counts the fibre, and his gut microbes multiply.
        </p>
        <div className="fp-actions">
          <FeedButton feeding={feeding} burst={burst} onFeed={feed} />
          <button type="button" className="fp-second" disabled={feeding} onClick={snap}>
            <ButtonIcon name="camera" />
            Snap a plate
          </button>
        </div>
        <p className="fp-score">
          <b key={`m${String(meals)}`}>{meals}</b> {meals === 1 ? 'meal' : 'meals'} ·{' '}
          <b key={`p${String(plants)}`}>{plants}</b> {plants === 1 ? 'plant' : 'plants'}
        </p>
      </section>
      <Decals fed={meals > 0} />
      <FoodStickers fed={fed} />
      <PlateStickers plates={plates} />
    </div>
  );
}
