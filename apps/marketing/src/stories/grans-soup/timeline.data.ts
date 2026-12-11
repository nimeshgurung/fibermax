import {
  INSIDE,
  OUTSIDE,
  type CaptionCue,
  type ClockCue,
  type FilmScript,
  type NarrationCue,
} from '../../shared/two-tables';

export const beats = {
  lonely: 72,
  cook: 138,
  pour: 278,
  table: 404,
  end: 566,
  total: 646,
} as const;

export const TABLE_PUSH = 92;

const captions: readonly CaptionCue[] = [
  {
    lines: ['Six weeks', 'in a new city.'],
    tones: OUTSIDE,
    window: [8, beats.lonely - 3],
    narrator: 'right',
  },
  {
    lines: ['Half empty', 'in here too.'],
    tones: INSIDE,
    window: [beats.lonely + 10, beats.cook - 3],
    narrator: 'right',
  },
  {
    lines: ['Gran said I eat', 'like a student.'],
    tones: OUTSIDE,
    window: [beats.cook + 10, beats.pour - 3],
    narrator: 'right',
  },
  {
    lines: ['Everyone', 'came back.'],
    tones: INSIDE,
    window: [beats.pour + 30, beats.table - 12],
    narrator: 'right',
  },
  {
    lines: ['Tastes like home.', 'Feels like it too.'],
    tones: OUTSIDE,
    window: [beats.table + 14, beats.table + TABLE_PUSH + 4],
    narrator: 'right',
  },
];

const narration: readonly NarrationCue[] = [
  { id: 'flat', window: [0, beats.lonely], side: 'right', moods: [[0, 'tired']], arrives: true },
  {
    id: 'lonely',
    window: [beats.lonely, beats.cook],
    side: 'right',
    moods: [[beats.lonely, 'tired']],
    arrives: true,
  },
  {
    id: 'cook',
    window: [beats.cook, beats.pour],
    side: 'right',
    moods: [
      [beats.cook, 'tired'],
      [beats.cook + 10, 'open'],
    ],
    arrives: true,
  },
  {
    id: 'pour',
    window: [beats.pour, beats.table],
    side: 'right',
    moods: [
      [beats.pour, 'open'],
      [beats.pour + 30, 'joy'],
    ],
    arrives: true,
  },
  {
    id: 'table',
    window: [beats.table, beats.table + TABLE_PUSH + 8],
    side: 'right',
    moods: [[beats.table, 'joy']],
    leaves: true,
  },
];

const clocks: readonly ClockCue[] = [
  { id: 'flat', window: [0, beats.lonely - 2], steps: [[0, '23:10']] },
  { id: 'sunday', window: [beats.cook, beats.pour - 2], steps: [[0, 'Sunday']] },
];

export const script: FilmScript = {
  palette: 'thirtyPlants',
  end: beats.end,
  total: beats.total,
  captions,
  narration,
  clocks,
  flashes: [beats.table],
  endLines: ['Cook something that', 'tastes like home.'],
};

export const soupName = 'Gran’s lentil soup';
