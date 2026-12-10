import type { Story } from '../../shared/catalogue';
import { VideoFrame } from './VideoFrame.component';
import './story.styles.css';

export function FilmRow({ films }: { films: readonly Story[] }) {
  return (
    <section className="story" aria-labelledby="films-title">
      <h2 id="films-title">Story films</h2>
      <ol className="films">
        {films.map((film) => (
          <li key={film.id} className="film">
            <h3>{film.title}</h3>
            <VideoFrame story={film} caption={film.video ?? film.title} />
          </li>
        ))}
      </ol>
    </section>
  );
}
