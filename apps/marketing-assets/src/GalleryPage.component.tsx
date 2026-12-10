import { useState } from 'react';
import { CarouselRow, FilmRow, ShapeSwitch, ZoneToggle } from './sections/story';
import { catalogue, type SlideShape } from './shared/catalogue';

const films = catalogue.filter((story) => story.video !== undefined);
const carousels = catalogue.filter((story) => story.slides.length > 0);

export function GalleryPage() {
  const [shape, setShape] = useState<SlideShape>('tall');
  const [safeZones, setSafeZones] = useState(false);
  return (
    <main className="gallery">
      <header className="mark">
        <img src="/mascot/idle.webp" alt="" />
        <h1>
          Fiber<em>Max</em>
        </h1>
      </header>
      <div className="controls">
        <ShapeSwitch shape={shape} onChange={setShape} />
        <ZoneToggle on={safeZones} onChange={setSafeZones} />
      </div>
      <FilmRow films={films} safeZones={safeZones} />
      <CarouselRow stories={carousels} shape={shape} safeZones={safeZones} />
    </main>
  );
}
