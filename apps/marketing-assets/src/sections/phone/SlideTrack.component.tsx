import { useRef, type UIEvent } from 'react';
import { Icon } from './Icon.component';
import type { Slide } from './phone.types';

type SlideTrackProps = {
  slides: readonly Slide[];
  size: { width: number; height: number };
  active: number;
  onActive: (index: number) => void;
};

export function SlideTrack({ slides, size, active, onActive }: SlideTrackProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const onScroll = (event: UIEvent<HTMLDivElement>) => {
    const track = event.currentTarget;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== active) onActive(index);
  };

  const go = (step: number) => {
    const track = trackRef.current;
    if (!track) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({
      left: (active + step) * track.clientWidth,
      behavior: smooth ? 'smooth' : 'auto',
    });
  };

  return (
    <div className="track">
      <div
        ref={trackRef}
        className="track__strip"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={`Slide ${active + 1} of ${slides.length}`}
        onScroll={onScroll}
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
            loading="lazy"
          />
        ))}
      </div>
      {active > 0 ? (
        <button
          type="button"
          className="track__arrow track__arrow--back"
          aria-label="Previous slide"
          onClick={() => {
            go(-1);
          }}
        >
          <Icon name="left" />
        </button>
      ) : null}
      {active < slides.length - 1 ? (
        <button
          type="button"
          className="track__arrow track__arrow--next"
          aria-label="Next slide"
          onClick={() => {
            go(1);
          }}
        >
          <Icon name="right" />
        </button>
      ) : null}
    </div>
  );
}
