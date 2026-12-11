import {
  INSIDE,
  OUTSIDE,
  type CaptionCue,
  type ClockCue,
  type FilmScript,
  type NarrationCue,
} from '../../shared/two-tables';

export const beats = {
  crust: 78,
  gate: 156,
  yawn: 210,
  night: 252,
  table: 330,
  feast: 408,
  park: 510,
  end: 624,
  total: 696,
} as const;

export const PARK_PUSH = 70;

const captions: readonly CaptionCue[] = [
  {
    lines: ['Breakfast is whatever', 'they leave.'],
    tones: OUTSIDE,
    window: [8, beats.crust - 3],
    narrator: 'right',
  },
  {
    lines: ['One crust.', 'For trillions.'],
    tones: INSIDE,
    window: [beats.crust + 24, beats.gate - 3],
    narrator: 'right',
  },
  {
    lines: ['So now', 'I make two.'],
    tones: OUTSIDE,
    window: [beats.night + 8, beats.table - 3],
    narrator: 'left',
  },
  {
    lines: ['We sit down', 'for it now.'],
    tones: OUTSIDE,
    window: [beats.table + 8, beats.feast - 3],
    narrator: 'left',
  },
  {
    lines: ['Breakfast', 'for everyone.'],
    tones: INSIDE,
    window: [beats.feast + 30, beats.park - 12],
    narrator: 'right',
  },
  {
    lines: ['Turns out', 'I was hungry too.'],
    tones: OUTSIDE,
    window: [beats.park + 14, beats.park + PARK_PUSH + 4],
    narrator: 'left',
  },
];

const narration: readonly NarrationCue[] = [
  {
    id: 'running-on-crusts',
    window: [0, beats.night],
    side: 'right',
    moods: [[0, 'tired']],
    arrives: true,
  },
  {
    id: 'two-jars',
    window: [beats.night, beats.feast],
    side: 'left',
    moods: [
      [beats.night, 'idle'],
      [beats.table, 'open'],
    ],
    arrives: true,
  },
  {
    id: 'feast',
    window: [beats.feast, beats.park],
    side: 'right',
    moods: [
      [beats.feast, 'open'],
      [beats.feast + 30, 'joy'],
    ],
    arrives: true,
  },
  {
    id: 'park',
    window: [beats.park, beats.park + PARK_PUSH + 8],
    side: 'left',
    moods: [[beats.park, 'joy']],
    arrives: true,
    leaves: true,
  },
];

const clocks: readonly ClockCue[] = [
  { id: 'crusts', window: [0, beats.crust - 2], steps: [[0, '7:40']] },
  { id: 'gate', window: [beats.gate, beats.yawn - 2], steps: [[0, '8:50']] },
  { id: 'jars', window: [beats.night, beats.table - 2], steps: [[0, '21:30']] },
  { id: 'sitting', window: [beats.table, beats.feast - 2], steps: [[0, '7:40']] },
  { id: 'park', window: [beats.park + 8, beats.park + PARK_PUSH], steps: [[0, 'Week 2']] },
];

export const script: FilmScript = {
  palette: 'coral',
  end: beats.end,
  total: beats.total,
  captions,
  narration,
  clocks,
  flashes: [beats.park],
  endLines: ['Feed yourself too.'],
};
