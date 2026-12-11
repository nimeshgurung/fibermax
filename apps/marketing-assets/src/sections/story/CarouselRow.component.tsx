import { useState, type ReactNode } from 'react';
import { Phone, PhotoFeed, ShortFeed, SlideTrack, type Pager } from '../phone';
import {
  mediaUrl,
  slideFile,
  slideShapes,
  type SlideShape,
  type Story,
} from '../../shared/catalogue';
import { ShapeSwitch } from './ShapeSwitch.component';
import { ZoneToggle } from './ZoneToggle.component';
import './story.styles.css';

const feedName: Readonly<Record<SlideShape, string>> = {
  tall: '9:16 short-video feed',
  slide: '4:5 photo feed',
};

type CardProps = { story: Story; shape: SlideShape; safeZones: boolean };

type FeedProps = CardProps & { pager: Pager; children: ReactNode };

function Feed({ story, shape, safeZones, pager, children }: FeedProps) {
  const caption = story.post ?? story.title;
  if (shape === 'slide') {
    return (
      <Phone tone="light" label={`${story.title} in a ${feedName.slide}`}>
        <PhotoFeed caption={caption} pager={pager}>
          {children}
        </PhotoFeed>
      </Phone>
    );
  }
  return (
    <Phone tone="dark" label={`${story.title} in a ${feedName.tall}`}>
      <ShortFeed caption={caption} pager={pager} safeZones={safeZones}>
        {children}
      </ShortFeed>
    </Phone>
  );
}

const slidesOf = (story: Story, shape: SlideShape) =>
  story.slides.map((alt, index) => ({ src: mediaUrl(slideFile(story, index, shape)), alt }));

function CarouselCard({ story, shape, safeZones }: CardProps) {
  const [active, setActive] = useState(0);
  const size = slideShapes[shape];
  const slides = slidesOf(story, shape);
  const ids = slides.map((slide) => slide.src);
  const pager = { ids, active: String(ids[active]) };
  return (
    <li className="item">
      <Feed story={story} shape={shape} safeZones={safeZones} pager={pager}>
        <SlideTrack slides={slides} size={size} active={active} onActive={setActive} />
      </Feed>
      <h3>{story.title}</h3>
    </li>
  );
}

type CarouselRowProps = {
  stories: readonly Story[];
  shape: SlideShape;
  onShape: (shape: SlideShape) => void;
  zones: { on: boolean; onChange: (on: boolean) => void };
};

export function CarouselRow({ stories, shape, onShape, zones }: CarouselRowProps) {
  return (
    <section className="story" aria-labelledby="carousels-title">
      <div className="story__head">
        <h2 id="carousels-title">Carousels</h2>
        <div className="controls">
          <ShapeSwitch shape={shape} onChange={onShape} />
          <ZoneToggle on={zones.on} onChange={zones.onChange} />
        </div>
      </div>
      <ol className="items items--grid">
        {stories.map((story) => (
          <CarouselCard
            key={`${story.id}-${shape}`}
            story={story}
            shape={shape}
            safeZones={zones.on}
          />
        ))}
      </ol>
    </section>
  );
}
