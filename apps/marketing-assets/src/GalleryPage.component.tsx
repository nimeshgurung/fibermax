import { FilmRow, StoryGroup } from './sections/story';
import { catalogue } from './shared/catalogue';

const films = catalogue.filter((story) => story.video !== undefined && story.slides.length === 0);

export function GalleryPage() {
  return (
    <main className="gallery">
      <header className="mark">
        <img src="/mascot/idle.webp" alt="" />
        <h1>
          Fiber<em>Max</em>
        </h1>
      </header>
      <FilmRow films={films} />
      {catalogue
        .filter((story) => !films.includes(story))
        .map((story) => (
          <StoryGroup key={story.id} story={story} />
        ))}
    </main>
  );
}
