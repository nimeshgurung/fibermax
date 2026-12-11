import { Phone, ShortFeed } from '../phone';
import type { Story } from '../../shared/catalogue';
import { FilmPlayer } from './FilmPlayer.component';
import './story.styles.css';

type FilmCardProps = { film: Story; safeZones: boolean; lead: boolean };

function FilmCard({ film, safeZones, lead }: FilmCardProps) {
  return (
    <li className="item">
      <Phone tone="dark" label={`${film.title} in a 9:16 short-video feed`}>
        <ShortFeed caption={film.video ?? film.title} safeZones={safeZones}>
          <FilmPlayer story={film} autoplay={lead} />
        </ShortFeed>
      </Phone>
      <h3>{film.title}</h3>
    </li>
  );
}

type FilmRowProps = { films: readonly Story[]; safeZones: boolean };

export function FilmRow({ films, safeZones }: FilmRowProps) {
  return (
    <section className="story" aria-labelledby="films-title">
      <div className="story__head">
        <h2 id="films-title">Films</h2>
      </div>
      <ol className="items items--shelf" tabIndex={0} aria-labelledby="films-title">
        {films.map((film, index) => (
          <FilmCard key={film.id} film={film} safeZones={safeZones} lead={index === 0} />
        ))}
      </ol>
    </section>
  );
}
