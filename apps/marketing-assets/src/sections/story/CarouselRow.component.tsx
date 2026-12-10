import { useState, type ReactNode } from 'react';
import { Phone, PhotoFeed, ShortFeed, SlideTrack, type Pager } from '../phone';
import {
  mediaUrl,
  slideFile,
  slideShapes,
  type SlideShape,
  type Story,
} from '../../shared/catalogue';
import { Files } from './Files.component';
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
      <h3>{story.title}</h3>
      <p className="item__kind">{feedName[shape]}</p>
      <Feed story={story} shape={shape} safeZones={safeZones} pager={pager}>
        <SlideTrack slides={slides} size={size} active={active} onActive={setActive} />
      </Feed>
      <p className="item__note">
        <b>
          {active + 1}/{slides.length}
        </b>{' '}
        {story.slides[active]}
      </p>
      <Files
        heading={`Raw slides, ${size.width} × ${size.height}`}
        current={pager.active}
        links={slides.map((slide, index) => ({
          href: slide.src,
          label: `${index + 1}`,
          title: `Slide ${index + 1}: ${slide.alt}`,
        }))}
      />
    </li>
  );
}

type CarouselRowProps = { stories: readonly Story[]; shape: SlideShape; safeZones: boolean };

export function CarouselRow({ stories, shape, safeZones }: CarouselRowProps) {
  return (
    <section className="story" aria-labelledby="carousels-title">
      <div className="story__head">
        <h2 id="carousels-title">Carousels</h2>
        <p>Swipe, or use the arrows.</p>
      </div>
      <ol className="items">
        {stories.map((story) => (
          <CarouselCard
            key={`${story.id}-${shape}`}
            story={story}
            shape={shape}
            safeZones={safeZones}
          />
        ))}
      </ol>
    </section>
  );
}
