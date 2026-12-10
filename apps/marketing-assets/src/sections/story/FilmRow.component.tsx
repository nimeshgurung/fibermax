import { Phone, ShortFeed } from '../phone';
import type { Story } from '../../shared/catalogue';
import { FilmPlayer } from './FilmPlayer.component';
import './story.styles.css';

function FilmCard({ film, safeZones }: { film: Story; safeZones: boolean }) {
  return (
    <li className="item">
      <h3>{film.title}</h3>
      <Phone tone="dark" label={`${film.title} in a 9:16 short-video feed`}>
        <ShortFeed caption={film.video ?? film.title} safeZones={safeZones}>
          <FilmPlayer story={film} />
        </ShortFeed>
      </Phone>
    </li>
  );
}

type FilmRowProps = { films: readonly Story[]; safeZones: boolean };

export function FilmRow({ films, safeZones }: FilmRowProps) {
  return (
    <section className="story" aria-labelledby="films-title">
      <div className="story__head">
        <h2 id="films-title">Story films</h2>
        <p>Films only run in 9:16.</p>
      </div>
      <ol className="items">
        {films.map((film) => (
          <FilmCard key={film.id} film={film} safeZones={safeZones} />
        ))}
      </ol>
    </section>
  );
}
