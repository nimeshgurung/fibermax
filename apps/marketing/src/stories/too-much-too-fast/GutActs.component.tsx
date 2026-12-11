import { span } from '../../shared/film';
import { steady, sway, viewBetween, type View } from '../../shared/storybook';
import { Crew, Dropped, everyone, GutHall, Wisps } from '../../shared/two-tables';
import { FILM, props } from './art.data';
import { FaintingNoodle } from './FaintingNoodle.component';
import { beats } from './timeline.data';

const WIDE = { x: 640, y: 985, zoom: 1.03 };
const BURIED = { x: 640, y: 1030, zoom: 1.1 };
const FEAST = { x: 640, y: 1030, zoom: 1.12 };

const LANDS = 16;
const FAINTS = LANDS + 6;
const PILE = { x: 640, y: 1530, scale: 1 };
const stragglers = [
  { id: 'left', lands: LANDS + 9, spot: { x: 330, y: 1300, scale: 0.5 } },
  { id: 'right', lands: LANDS + 15, spot: { x: 930, y: 1330, scale: 0.46 } },
  { id: 'far', lands: LANDS + 21, spot: { x: 650, y: 800, scale: 0.34 } },
] as const;

const queasy = (seat: { delay: number }) => ({
  steps: [
    [0, 'awake'],
    [LANDS + Math.round(seat.delay / 2), 'queasy'],
  ] as const,
});
const farSide = everyone(queasy, ['spike', 'pip', 'wiggle']);
const nearSide = everyone(queasy, ['bloop', 'fuzz']);

function shaken(view: View, frame: number): View {
  const jolt = 18 * (1 - span(frame, LANDS, LANDS + 16)) * (frame >= LANDS ? 1 : 0);
  return { ...view, x: view.x + jolt * sway(frame, 0.6), y: view.y + jolt * sway(frame, 0.5, 2) };
}

export function BeanAvalanche({ frame }: { frame: number }) {
  const length = beats.phone - beats.avalanche;
  return (
    <GutHall
      film={FILM}
      view={shaken(viewBetween(BURIED, WIDE, span(frame, 0, length, steady)), frame)}
      warm={span(frame, LANDS - 2, LANDS + 14)}
    >
      <Crew film={FILM} frame={frame} roles={farSide} />
      <Dropped art={props.avalanche} frame={frame} lands={LANDS} spot={PILE} squash={0.05} />
      {stragglers.map((heap) => (
        <Dropped key={heap.id} art={props.heap} frame={frame} lands={heap.lands} spot={heap.spot} />
      ))}
      <FaintingNoodle frame={frame} startles={LANDS} faints={FAINTS} />
      <Crew film={FILM} frame={frame} roles={nearSide} />
    </GutHall>
  );
}

const CHEER = 88;
const ALREADY = -30;
const arrivals = [
  { id: 'wiggle', enters: 14, dish: props.dishBeans, spot: { x: 556, y: 1096, scale: 0.37 } },
  { id: 'noodle', enters: 32, dish: props.dishGreens, spot: { x: 726, y: 1096, scale: 0.37 } },
  { id: 'spike', enters: 50, dish: props.dishSoup, spot: { x: 640, y: 1226, scale: 0.64 } },
  { id: 'pip', enters: 68, dish: props.pear, spot: { x: 806, y: 1436, scale: 0.3 } },
] as const;
const OATS = { x: 640, y: 1462, scale: 0.98 };
const SOUP = arrivals[2];

const table = everyone((seat, id) => {
  const enters = arrivals.find((arrival) => arrival.id === id)?.enters;
  return {
    steps: [
      [enters ?? 0, 'lit'],
      [CHEER + seat.delay, 'cheer'],
    ],
    enters,
  };
});

export function NewFriends({ frame }: { frame: number }) {
  const length = beats.chilli - beats.friends;
  return (
    <GutHall film={FILM} view={viewBetween(FEAST, WIDE, span(frame, 0, length, steady))} warm={1}>
      <Crew film={FILM} frame={frame} roles={table} />
      <Dropped art={props.dishOats} frame={frame} lands={ALREADY} spot={OATS} />
      {arrivals.map((arrival) => (
        <Dropped
          key={arrival.id}
          art={arrival.dish}
          frame={frame}
          lands={arrival.enters + 6}
          spot={arrival.spot}
        />
      ))}
      <Wisps
        x={SOUP.spot.x}
        y={SOUP.spot.y - 150}
        frame={frame}
        strength={0.6 * span(frame, SOUP.enters + 10, SOUP.enters + 24)}
        reach={130}
      />
      <Wisps x={OATS.x} y={OATS.y - 200} frame={frame} strength={0.8} />
    </GutHall>
  );
}
