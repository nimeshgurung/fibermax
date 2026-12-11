import { span } from '../../shared/film';
import { settle, steady, viewBetween } from '../../shared/storybook';
import { Crew, Dropped, everyone, GutHall, type CrewRoles } from '../../shared/two-tables';
import { FILM, props } from './art.data';
import { BerryCatch, type Toss } from './BerryCatch.component';
import { beats } from './timeline.data';

const HEAD = { x: 640, y: 1100, zoom: 1.15 };
const WIDE = { x: 640, y: 985, zoom: 1.03 };
const LEANING_IN = { x: 640, y: 1080, zoom: 1.1 };

const TOAST = { x: 640, y: 1446, scale: 0.86 };
const BERRY_SIZE = 0.2;
const ANOTHER = beats.another - beats.oneThing;
const BEANS_LAND = ANOTHER + 14;

const rain = [
  { id: 'first', art: props.raspberry, lands: 6, x: 560, y: 1250 },
  { id: 'second', art: props.blueberry, lands: 9, x: 700, y: 1215 },
  { id: 'third', art: props.raspberry, lands: 12, x: 610, y: 1170 },
  { id: 'fourth', art: props.blueberry, lands: 15, x: 735, y: 1300 },
  { id: 'fifth', art: props.raspberry, lands: 18, x: 545, y: 1310 },
] as const;

const tosses: Readonly<Record<'fuzz' | 'spike', Toss>> = {
  fuzz: { bounce: { x: 840, y: 1380 }, catcher: { x: 1040, y: 1300 }, lands: 10, caught: 22 },
  spike: { bounce: { x: 520, y: 1120 }, catcher: { x: 420, y: 880 }, lands: 16, caught: 28 },
};

const adds = [
  { id: 'pear', art: props.pear, lands: ANOTHER - 10, spot: { x: 520, y: 1235, scale: 0.3 } },
  { id: 'yoghurt', art: props.yoghurt, lands: ANOTHER - 4, spot: { x: 775, y: 1240, scale: 0.34 } },
  {
    id: 'beans',
    art: props.beansOnToast,
    lands: BEANS_LAND,
    spot: { x: TOAST.x, y: TOAST.y + 4, scale: 0.72 },
  },
] as const;

const lightsUp: Partial<Readonly<Record<string, number>>> = {
  noodle: -8,
  wiggle: -6,
  bloop: -2,
  pip: 0,
};

const dozing = everyone(() => ({ steps: [[0, 'grey']] }));

const firstFriends: CrewRoles = {
  fuzz: {
    steps: [
      [0, 'grey'],
      [tosses.fuzz.caught, 'lit'],
      [ANOTHER, 'cheer'],
    ],
  },
  spike: {
    steps: [
      [0, 'grey'],
      [tosses.spike.caught, 'lit'],
      [ANOTHER + 4, 'cheer'],
    ],
  },
};

const wholeCrew = everyone((seat, id) => {
  const first = firstFriends[id];
  if (first) return first;
  const lit = ANOTHER + (lightsUp[id] ?? 0);
  return {
    steps: [
      [0, 'grey'],
      [12 + seat.delay, 'awake'],
      [lit, 'lit'],
      [ANOTHER + 16 + seat.delay, 'cheer'],
    ],
  };
});

export function NothingChanged({ frame }: { frame: number }) {
  return (
    <GutHall
      film={FILM}
      view={viewBetween(HEAD, WIDE, span(frame, 0, beats.berries - beats.asleep, settle))}
      warm={0}
    >
      <Crew film={FILM} frame={frame} roles={dozing} />
      <Dropped art={props.toast} frame={frame} lands={10} spot={TOAST} />
    </GutHall>
  );
}

export function OneThing({ frame }: { frame: number }) {
  return (
    <GutHall
      film={FILM}
      view={viewBetween(LEANING_IN, WIDE, span(frame, 0, beats.thursday - beats.oneThing, steady))}
      warm={span(frame, ANOTHER - 10, ANOTHER + 16)}
    >
      <Crew film={FILM} frame={frame} roles={wholeCrew} />
      {frame < BEANS_LAND ? (
        <Dropped art={props.toast} frame={frame} lands={-20} spot={TOAST} />
      ) : null}
      {rain.map((berry) => (
        <Dropped
          key={berry.id}
          art={berry.art}
          frame={frame}
          lands={berry.lands}
          spot={{ x: berry.x, y: berry.y, scale: BERRY_SIZE }}
          squash={0.25}
        />
      ))}
      <BerryCatch art={props.raspberry} frame={frame} toss={tosses.fuzz} scale={BERRY_SIZE} />
      <BerryCatch art={props.blueberry} frame={frame} toss={tosses.spike} scale={BERRY_SIZE} />
      {adds.map((add) => (
        <Dropped key={add.id} art={add.art} frame={frame} lands={add.lands} spot={add.spot} />
      ))}
    </GutHall>
  );
}
