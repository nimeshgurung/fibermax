import { span } from '../../shared/film';
import { bump, Poses, settle, steady, viewBetween } from '../../shared/storybook';
import { Crew, crewArt, Dropped, everyone, GutHall, seats, Wisps } from '../../shared/two-tables';
import { bloopYawn, FILM, props } from './art.data';
import { beats } from './timeline.data';

const HEAD = { x: 640, y: 1100, zoom: 1.15 };
const WIDE = { x: 640, y: 985, zoom: 1.03 };
const FEAST = { x: 640, y: 1030, zoom: 1.12 };
const NEAR_BLOOP = { x: 400, y: 1215, zoom: 1.4 };
const NEARER = { x: 388, y: 1206, zoom: 1.48 };

const CRUST = { lands: 14, spot: { x: 640, y: 1392, scale: 0.62 } };
const BIG_BOWL = { lands: 10, spot: { x: 640, y: 1462, scale: 0.98 } };
const SMALL_BOWL = { lands: 22, spot: { x: 640, y: 1240, scale: 0.58 } };
const CHEER_AFTER = 36;
const NOT_BLOOP = ['spike', 'pip', 'wiggle', 'noodle', 'fuzz'] as const;

const staring = everyone((seat) => ({
  steps: [
    [0, 'grey'],
    [CRUST.lands + 4 + seat.delay, 'awake'],
  ],
}));

const dozing = everyone(() => ({ steps: [[0, 'awake']] }), NOT_BLOOP);

const fed = everyone((seat) => ({
  steps: [
    [0, 'grey'],
    [BIG_BOWL.lands + seat.delay, 'lit'],
    [BIG_BOWL.lands + seat.delay + CHEER_AFTER, 'cheer'],
  ],
}));

export function OneCrust({ frame }: { frame: number }) {
  return (
    <GutHall film={FILM} view={viewBetween(HEAD, WIDE, span(frame, 0, 54, settle))} warm={0}>
      <Crew film={FILM} frame={frame} roles={staring} />
      <Dropped art={props.crust} frame={frame} lands={CRUST.lands} spot={CRUST.spot} />
    </GutHall>
  );
}

export function BigYawn({ frame }: { frame: number }) {
  const length = beats.night - beats.yawn;
  const stretch = bump(frame, 2, length - 4);
  return (
    <GutHall
      film={FILM}
      view={viewBetween(NEAR_BLOOP, NEARER, span(frame, 0, length, steady))}
      warm={0}
    >
      <Crew film={FILM} frame={frame} roles={dozing} />
      <Dropped art={props.crust} frame={frame} lands={0} spot={CRUST.spot} />
      <Poses
        poses={[
          { art: crewArt(FILM, 'bloop', 'awake'), from: 0 },
          { art: bloopYawn, from: 3, fade: 5 },
        ]}
        frame={frame}
        at={{
          x: seats.bloop.x,
          y: seats.bloop.y,
          scale: 1,
          turn: -3 * stretch,
          sx: 1 - 0.02 * stretch,
          sy: 1 + 0.06 * stretch,
        }}
      />
    </GutHall>
  );
}

export function BreakfastForEveryone({ frame }: { frame: number }) {
  return (
    <GutHall
      film={FILM}
      view={viewBetween(FEAST, WIDE, span(frame, 0, beats.park - beats.feast, steady))}
      warm={span(frame, BIG_BOWL.lands, BIG_BOWL.lands + 30)}
    >
      <Crew film={FILM} frame={frame} roles={fed} />
      <Dropped art={props.oats} frame={frame} lands={SMALL_BOWL.lands} spot={SMALL_BOWL.spot} />
      <Wisps
        x={SMALL_BOWL.spot.x}
        y={SMALL_BOWL.spot.y - 120}
        frame={frame}
        strength={0.6 * span(frame, SMALL_BOWL.lands + 4, SMALL_BOWL.lands + 18)}
        reach={120}
      />
      <Dropped art={props.oats} frame={frame} lands={BIG_BOWL.lands} spot={BIG_BOWL.spot} />
      <Wisps
        x={BIG_BOWL.spot.x}
        y={BIG_BOWL.spot.y - 200}
        frame={frame}
        strength={span(frame, BIG_BOWL.lands + 4, BIG_BOWL.lands + 18)}
      />
    </GutHall>
  );
}
