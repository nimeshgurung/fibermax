import { StoryGroup } from './sections/story';
import { catalogue } from './shared/catalogue';

export function GalleryPage() {
  return (
    <main className="gallery">
      <header className="mark">
        <img src="/mascot/idle.webp" alt="" />
        <h1>
          Fiber<em>Max</em>
        </h1>
      </header>
      {catalogue.map((story) => (
        <StoryGroup key={story.id} story={story} />
      ))}
    </main>
  );
}
