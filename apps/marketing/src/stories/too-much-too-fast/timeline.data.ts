import {
  INSIDE,
  OUTSIDE,
  type CaptionCue,
  type ClockCue,
  type FilmScript,
  type NarrationCue,
} from '../../shared/two-tables';

export const beats = {
  avalanche: 78,
  phone: 180,
  app: 204,
  bowls: 252,
  counter: 318,
  friends: 396,
  chilli: 504,
  end: 624,
  total: 696,
} as const;

export const CHILLI_PUSH = 72;

export const days = [
  { label: 'Day 3', at: 0 },
  { label: 'Day 6', at: 22 },
  { label: 'Day 10', at: 44 },
] as const;

export const advice = { headline: 'Start slow.', pace: '+3 g a week' } as const;

const captions: readonly CaptionCue[] = [
  {
    lines: ['Zero fibre', 'to this.'],
    tones: OUTSIDE,
    window: [8, beats.avalanche - 3],
    narrator: 'right',
  },
  {
    lines: ['My lot were', 'not ready.'],
    tones: INSIDE,
    window: [beats.avalanche + 34, beats.phone - 3],
    narrator: 'right',
  },
  {
    lines: ['Started small.', 'Stayed small.'],
    tones: OUTSIDE,
    window: [beats.counter + 8, beats.friends - 3],
    narrator: 'left',
  },
  {
    lines: ['One new friend', 'at a time.'],
    tones: INSIDE,
    window: [beats.friends + 14, beats.chilli - 12],
    narrator: 'right',
  },
  {
    lines: ['Slow was', 'the fast way.'],
    tones: OUTSIDE,
    window: [beats.chilli + 14, beats.chilli + CHILLI_PUSH + 4],
    narrator: 'left',
  },
];

const narration: readonly NarrationCue[] = [
  {
    id: 'all-at-once',
    window: [0, beats.app + 4],
    side: 'right',
    moods: [
      [0, 'tired'],
      [beats.avalanche + 18, 'open'],
      [beats.phone, 'idle'],
    ],
    arrives: true,
    leaves: true,
  },
  {
    id: 'small-bowls',
    window: [beats.bowls, beats.friends],
    side: 'left',
    moods: [[beats.bowls, 'idle']],
    arrives: true,
  },
  {
    id: 'new-friends',
    window: [beats.friends, beats.chilli],
    side: 'right',
    moods: [
      [beats.friends, 'open'],
      [beats.friends + 14, 'joy'],
    ],
    arrives: true,
  },
  {
    id: 'chilli',
    window: [beats.chilli, beats.chilli + CHILLI_PUSH + 8],
    side: 'left',
    moods: [[beats.chilli, 'joy']],
    arrives: true,
    leaves: true,
  },
];

const clocks: readonly ClockCue[] = [
  { id: 'sofa', window: [0, beats.avalanche - 2], steps: [[0, 'Day 1']] },
  { id: 'app', window: [beats.phone, beats.app - 2], steps: [[0, 'Day 1']] },
  {
    id: 'small-bowls',
    window: [beats.bowls, beats.friends - 2],
    steps: days.map((day) => [beats.bowls + day.at, day.label] as const),
  },
  {
    id: 'chilli',
    window: [beats.chilli + 8, beats.chilli + CHILLI_PUSH],
    steps: [[0, 'Week 5']],
  },
];

export const script: FilmScript = {
  palette: 'tidePool',
  end: beats.end,
  total: beats.total,
  captions,
  narration,
  clocks,
  flashes: [beats.chilli],
  endLines: ['Start small.', 'Keep going.'],
};
