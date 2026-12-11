import type { StickerTone } from '@fibermax/design-system/tokens';
import type { ClockStep, MoodStep, NarratorSide } from '../../shared/film';

export const beats = {
  asleep: 72,
  coffee: 138,
  drip: 222,
  evening: 294,
  morning: 360,
  feast: 414,
  dayNine: 524,
  end: 644,
  total: 720,
} as const;

export const DESK_PUSH = 70;

export const DAWN: readonly [number, number] = [beats.morning - 14, beats.morning + 12];

type Window = readonly [number, number];
type Tones = readonly [StickerTone, StickerTone];

type Caption = { lines: readonly string[]; tones: Tones; window: Window; narrator: NarratorSide };

const OUTSIDE: Tones = ['lilac', 'mint'];
const INSIDE: Tones = ['pink', 'yellow'];

export const captions: readonly Caption[] = [
  {
    lines: ['Every day.', 'Three o’clock.'],
    tones: OUTSIDE,
    window: [8, beats.asleep - 3],
    narrator: 'right',
  },
  {
    lines: ['Running', 'on toast.'],
    tones: INSIDE,
    window: [beats.asleep + 10, beats.coffee - 3],
    narrator: 'left',
  },
  {
    lines: ['I thought I needed', 'more coffee.'],
    tones: OUTSIDE,
    window: [beats.coffee + 8, beats.drip - 3],
    narrator: 'right',
  },
  {
    lines: ['So I started feeding', 'the other lot.'],
    tones: OUTSIDE,
    window: [beats.evening + 10, beats.feast - 3],
    narrator: 'right',
  },
  {
    lines: ['Lunch for', 'trillions.'],
    tones: INSIDE,
    window: [beats.feast + 30, beats.dayNine - 12],
    narrator: 'right',
  },
  {
    lines: ['Three o’clock is just', 'three o’clock now.'],
    tones: OUTSIDE,
    window: [beats.dayNine + 14, beats.dayNine + DESK_PUSH + 4],
    narrator: 'right',
  },
];

type Narration = {
  id: string;
  window: Window;
  side: NarratorSide;
  moods: readonly MoodStep[];
  arrives?: boolean;
  leaves?: boolean;
};

const NARRATOR_LEAVES = beats.dayNine + DESK_PUSH + 8;

export const narration: readonly Narration[] = [
  { id: 'slump', window: [0, beats.asleep], side: 'right', moods: [[0, 'tired']], arrives: true },
  {
    id: 'asleep',
    window: [beats.asleep, beats.coffee],
    side: 'left',
    moods: [[beats.asleep, 'tired']],
    arrives: true,
  },
  {
    id: 'coffee',
    window: [beats.coffee, beats.drip],
    side: 'right',
    moods: [
      [beats.coffee, 'tired'],
      [beats.coffee + 8, 'open'],
    ],
    arrives: true,
  },
  {
    id: 'drip',
    window: [beats.drip, beats.evening],
    side: 'left',
    moods: [[beats.drip, 'open']],
    arrives: true,
  },
  {
    id: 'kitchen',
    window: [beats.evening, beats.feast],
    side: 'right',
    moods: [[beats.evening, 'idle']],
    arrives: true,
  },
  {
    id: 'feast',
    window: [beats.feast, beats.dayNine],
    side: 'right',
    moods: [
      [beats.feast, 'open'],
      [beats.feast + 30, 'joy'],
    ],
  },
  {
    id: 'day-nine',
    window: [beats.dayNine, NARRATOR_LEAVES],
    side: 'right',
    moods: [[beats.dayNine, 'joy']],
    leaves: true,
  },
];

type Clock = { id: string; window: Window; steps: readonly ClockStep[] };

export const clocks: readonly Clock[] = [
  { id: 'slump', window: [0, beats.asleep - 2], steps: [[0, '15:02']] },
  { id: 'coffee', window: [beats.coffee, beats.drip - 2], steps: [[0, '15:11']] },
  {
    id: 'night',
    window: [beats.evening, beats.feast - 2],
    steps: [
      [0, '19:40'],
      [DAWN[0], '22:15'],
      [DAWN[0] + 4, '00:50'],
      [DAWN[0] + 8, '03:25'],
      [DAWN[0] + 12, '05:45'],
      [DAWN[0] + 16, '7:10'],
    ],
  },
  {
    id: 'day-nine',
    window: [beats.dayNine + 8, beats.dayNine + DESK_PUSH],
    steps: [[0, 'Day 9 · 15:02']],
  },
];

export const worries = [
  { text: 'Third coffee', tone: 'pink', turn: -3, at: 26 },
  { text: 'Can’t focus', tone: 'yellow', turn: 2, at: 42 },
  { text: 'Biscuits again', tone: 'mint', turn: -2, at: 58 },
] as const;

export const meals = { supper: 'Lentil soup', breakfast: 'Oats & berries' } as const;

export const endLines = ['A little more fibre.', 'A lot more afternoon.'] as const;
