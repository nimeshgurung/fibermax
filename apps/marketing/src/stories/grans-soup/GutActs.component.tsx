import { AbsoluteFill } from 'remotion';
import { span } from '../../shared/film';
import { settle, steady, storybookColors, viewBetween } from '../../shared/storybook';
import { Crew, Dropped, everyone, GutHall, type CrewRoles } from '../../shared/two-tables';
import { FILM, props } from './art.data';
import { SoupPour } from './SoupPour.component';
import { beats } from './timeline.data';

const HEAD = { x: 640, y: 1100, zoom: 1.15 };
const WIDE = { x: 640, y: 985, zoom: 1.03 };
const FEAST = { x: 640, y: 1030, zoom: 1.12 };

const POUR = { starts: 4, lands: 12 };
const TUREEN = { x: 640, y: 1250, scale: 1.15 };
const DISHES = [
  { id: 'oats', art: props.oats, lands: 30, spot: { x: 640, y: 1468, scale: 0.62 } },
  { id: 'beans', art: props.beans, lands: 38, spot: { x: 452, y: 1330, scale: 0.42 } },
  { id: 'greens', art: props.greens, lands: 44, spot: { x: 828, y: 1330, scale: 0.42 } },
] as const;

const FAR_AWAY = ['spike', 'pip'];
const CHEER_AFTER = 30;

const lonely: CrewRoles = { spike: { steps: [[0, 'grey']] }, pip: { steps: [[0, 'grey']] } };

const backAgain = everyone((seat, id) => {
  const at = POUR.lands + seat.delay;
  if (FAR_AWAY.includes(id)) {
    return {
      steps: [
        [0, 'grey'],
        [at, 'lit'],
        [at + CHEER_AFTER, 'cheer'],
      ],
    };
  }
  return {
    enters: at + 6,
    steps: [
      [0, 'lit'],
      [at + 6 + CHEER_AFTER, 'cheer'],
    ],
  };
});

function Dim({ amount }: { amount: number }) {
  return (
    <AbsoluteFill
      style={{ background: storybookColors.dusk, opacity: amount, mixBlendMode: 'multiply' }}
    />
  );
}

export function HalfEmpty({ frame }: { frame: number }) {
  return (
    <>
      <GutHall
        film={FILM}
        view={viewBetween(HEAD, WIDE, span(frame, 0, beats.cook - beats.lonely, settle))}
        warm={0}
      >
        <Crew film={FILM} frame={frame} roles={lonely} />
      </GutHall>
      <Dim amount={0.4} />
    </>
  );
}

export function SoupPours({ frame }: { frame: number }) {
  const warm = span(frame, POUR.lands + 2, POUR.lands + 28);
  return (
    <>
      <GutHall
        film={FILM}
        view={viewBetween(FEAST, WIDE, span(frame, 0, beats.table - beats.pour, steady))}
        warm={warm}
      >
        <Crew film={FILM} frame={frame} roles={backAgain} />
        {DISHES.map((dish) => (
          <Dropped key={dish.id} art={dish.art} frame={frame} lands={dish.lands} spot={dish.spot} />
        ))}
        <SoupPour frame={frame} cues={POUR} spot={TUREEN} />
      </GutHall>
      <Dim amount={0.4 * (1 - warm)} />
    </>
  );
}
