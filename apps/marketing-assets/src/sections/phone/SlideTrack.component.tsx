import { useRef, useState, type PointerEvent } from 'react';
import { Icon } from './Icon.component';
import type { Slide } from './phone.types';

type SlideTrackProps = {
  slides: readonly Slide[];
  size: { width: number; height: number };
  active: number;
  onActive: (index: number) => void;
};

const swipeShare = 0.18;

const resistance = (share: number, active: number, last: number) =>
  Math.min(1, 0.3 + (share > 0 ? active : last - active));

function Arrow({ side, onGo }: { side: 'back' | 'next'; onGo: () => void }) {
  return (
    <button
      type="button"
      className={`track__arrow track__arrow--${side}`}
      aria-label={side === 'back' ? 'Previous slide' : 'Next slide'}
      onPointerDown={(event) => {
        event.stopPropagation();
      }}
      onClick={onGo}
    >
      <Icon name={side === 'back' ? 'left' : 'right'} />
    </button>
  );
}

export function SlideTrack({ slides, size, active, onActive }: SlideTrackProps) {
  const startRef = useRef<number | null>(null);
  const [drag, setDrag] = useState(0);
  const last = slides.length - 1;
  const go = (index: number) => {
    onActive(Math.min(last, Math.max(0, index)));
  };

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    startRef.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (startRef.current === null) return;
    const share = (event.clientX - startRef.current) / event.currentTarget.clientWidth;
    setDrag(share * resistance(share, active, last));
  };
  const onUp = () => {
    if (startRef.current === null) return;
    startRef.current = null;
    if (drag < -swipeShare) go(active + 1);
    if (drag > swipeShare) go(active - 1);
    setDrag(0);
  };

  return (
    <div
      className="track"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={`Slide ${active + 1} of ${slides.length}`}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') go(active + 1);
        if (event.key === 'ArrowLeft') go(active - 1);
      }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <div
        className={drag === 0 ? 'track__strip' : 'track__strip track__strip--drag'}
        style={{ transform: `translateX(${(drag - active) * 100}%)` }}
      >
        {slides.map((slide) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width={size.width}
            height={size.height}
            draggable={false}
            decoding="async"
          />
        ))}
      </div>
      {active > 0 ? (
        <Arrow
          side="back"
          onGo={() => {
            go(active - 1);
          }}
        />
      ) : null}
      {active < last ? (
        <Arrow
          side="next"
          onGo={() => {
            go(active + 1);
          }}
        />
      ) : null}
    </div>
  );
}
