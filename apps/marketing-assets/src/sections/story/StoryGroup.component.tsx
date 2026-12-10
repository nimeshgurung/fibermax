import { mediaUrl, slideFile, type Story } from '../../shared/catalogue';
import { VideoFrame } from './VideoFrame.component';
import './story.styles.css';

export function StoryGroup({ story }: { story: Story }) {
  const titleId = `${story.id}-title`;
  return (
    <section className="story" aria-labelledby={titleId}>
      <h2 id={titleId}>{story.title}</h2>
      <div className="story__body">
        <VideoFrame story={story} />
        <ol className="story__slides">
          {story.slides.map((caption, index) => {
            const src = mediaUrl(slideFile(story, index));
            return (
              <li key={src} className="slide">
                <a href={src} target="_blank" rel="noreferrer">
                  <img src={src} alt={caption} width={1080} height={1350} loading="lazy" />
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
