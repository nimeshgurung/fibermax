import {
  mediaUrl,
  slideFile,
  slideShapes,
  type SlideShape,
  type Story,
} from '../../shared/catalogue';
import { VideoFrame } from './VideoFrame.component';
import './story.styles.css';

export function StoryGroup({ story, shape }: { story: Story; shape: SlideShape }) {
  const titleId = `${story.id}-title`;
  const size = slideShapes[shape];
  return (
    <section className="story" aria-labelledby={titleId}>
      <h2 id={titleId}>{story.title}</h2>
      <div
        className={story.video === undefined ? 'story__body story__body--slides' : 'story__body'}
      >
        {story.video === undefined ? null : <VideoFrame story={story} caption={story.video} />}
        <ol className={`story__slides story__slides--${shape}`}>
          {story.slides.map((caption, index) => {
            const src = mediaUrl(slideFile(story, index, shape));
            return (
              <li key={src} className="slide">
                <a href={src} target="_blank" rel="noreferrer">
                  <img
                    src={src}
                    alt={caption}
                    width={size.width}
                    height={size.height}
                    loading="lazy"
                  />
                </a>
                <p>{caption}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
