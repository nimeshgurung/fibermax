import { easeIn, span } from '../../shared/film';
import { bump, Sprite, sway } from '../../shared/storybook';
import { crewArt, seats } from '../../shared/two-tables';
import { FILM, props } from './art.data';

type FaintingNoodleProps = { frame: number; startles: number; faints: number };

const TIP = 8;
const SWAP = 4;
const TWITCH = 26;

export function FaintingNoodle({ frame, startles, faints }: FaintingNoodleProps) {
  const seat = seats.noodle;
  const tipping = span(frame, faints, faints + TIP, easeIn);
  const down = span(frame, faints + TIP - SWAP, faints + TIP);
  const dizzy = span(frame, startles, faints);
  return (
    <>
      {down < 1 ? (
        <Sprite
          art={crewArt(FILM, 'noodle', 'awake')}
          at={{
            x: seat.x + 6 * dizzy * sway(frame, 1.1),
            y: seat.y - 34 * bump(frame, startles, 10),
            scale: 1,
            turn: 5 * dizzy * sway(frame, 2) + 76 * tipping,
            opacity: 1 - down,
          }}
        />
      ) : null}
      <Sprite
        art={props.fainted}
        at={{
          x: seat.x - 50,
          y: seat.y + 34,
          scale: 1,
          opacity: down,
          sy:
            1 - 0.16 * bump(frame, faints + TIP, 8) + 0.05 * bump(frame, faints + TIP + TWITCH, 8),
        }}
      />
    </>
  );
}
