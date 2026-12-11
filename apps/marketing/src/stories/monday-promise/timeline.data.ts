import {
  INSIDE,
  OUTSIDE,
  type CaptionCue,
  type ClockCue,
  type FilmScript,
  type NarrationCue,
} from '../../shared/two-tables';

export const beats = {
  night: 46,
  asleep: 102,
  berries: 164,
  oneThing: 266,
  another: 326,
  thursday: 410,
  end: 574,
  total: 654,
} as const;

export const THURSDAY_PUSH = 92;

const streak = {
  three: beats.another - 10,
  seven: beats.another - 4,
  twelve: beats.another + 14,
};

const captions: readonly CaptionCue[] = [
  {
    lines: ['Every Monday.', 'Every Thursday.'],
    tones: OUTSIDE,
    window: [8, beats.asleep - 3],
    narrator: 'left',
  },
  {
    lines: ['Nothing changed', 'in here.'],
    tones: INSIDE,
    window: [beats.asleep + 10, beats.berries - 3],
    narrator: 'right',
  },
  {
    lines: ['What if I just', 'added something?'],
    tones: OUTSIDE,
    window: [beats.berries + 10, beats.oneThing - 3],
    narrator: 'right',
  },
  {
    lines: ['One thing', 'at a time.'],
    tones: INSIDE,
    window: [beats.oneThing + 10, beats.another - 3],
    narrator: 'left',
  },
  {
    lines: ['Then another.', 'Then another.'],
    tones: INSIDE,
    window: [beats.another + 10, beats.thursday - 12],
    narrator: 'right',
  },
  {
    lines: ['First diet', 'I didn’t quit.', 'Wasn’t one.'],
    tones: OUTSIDE,
    window: [beats.thursday + 14, beats.thursday + THURSDAY_PUSH + 4],
    narrator: 'right',
  },
];

const narration: readonly NarrationCue[] = [
  { id: 'promise', window: [0, beats.asleep], side: 'left', moods: [[0, 'tired']], arrives: true },
  {
    id: 'asleep',
    window: [beats.asleep, beats.berries],
    side: 'right',
    moods: [[beats.asleep, 'tired']],
    arrives: true,
  },
  {
    id: 'berries',
    window: [beats.berries, beats.oneThing],
    side: 'right',
    moods: [
      [beats.berries, 'idle'],
      [beats.berries + 10, 'open'],
    ],
    arrives: true,
  },
  {
    id: 'one-thing',
    window: [beats.oneThing, beats.another],
    side: 'left',
    moods: [[beats.oneThing, 'open']],
    arrives: true,
  },
  {
    id: 'another',
    window: [beats.another, beats.thursday],
    side: 'right',
    moods: [[beats.another, 'joy']],
    arrives: true,
  },
  {
    id: 'thursday',
    window: [beats.thursday, beats.thursday + THURSDAY_PUSH + 8],
    side: 'right',
    moods: [[beats.thursday, 'joy']],
    leaves: true,
  },
];

const clocks: readonly ClockCue[] = [
  { id: 'monday', window: [0, beats.night - 2], steps: [[0, 'Monday']] },
  { id: 'night', window: [beats.night, beats.asleep - 2], steps: [[0, 'Thursday · 23:40']] },
  { id: 'berries', window: [beats.berries, beats.oneThing - 2], steps: [[0, 'Monday']] },
  {
    id: 'streak',
    window: [streak.three, beats.thursday - 2],
    steps: [
      [streak.three, 'Day 3'],
      [streak.seven, 'Day 7'],
      [streak.twelve, 'Day 12'],
    ],
  },
  {
    id: 'thursday',
    window: [beats.thursday + 8, beats.thursday + THURSDAY_PUSH],
    steps: [[0, 'Thursday']],
  },
];

export const script: FilmScript = {
  palette: 'berryViolet',
  end: beats.end,
  total: beats.total,
  captions,
  narration,
  clocks,
  flashes: [beats.thursday],
  endLines: ['Don’t cut.', 'Add.'],
};

export const notes = { monday: ['NO', 'CARBS'], later: ['add', 'one', 'thing'] } as const;
