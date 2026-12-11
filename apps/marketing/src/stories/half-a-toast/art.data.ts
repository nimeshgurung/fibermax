import { filmArt, wallColors } from '../../shared/two-tables';

export const FILM = 'half-a-toast';

const art = filmArt(FILM);

export const sets = {
  kitchen: { back: art.layer('kitchen-bg'), wall: wallColors.kitchen },
  gate: { back: art.layer('gate-bg'), wall: wallColors.sky },
  night: { back: art.layer('night-bg'), wall: wallColors.lamplit },
  table: { back: art.layer('table-bg'), wall: wallColors.kitchen },
  park: { back: art.layer('park-bg'), wall: wallColors.sky },
};

export const fronts = {
  kitchen: art.layer('kitchen-fg'),
  night: art.layer('night-fg'),
  nightBlink: art.layer('night-fg-b'),
  table: art.layer('table-fg'),
};

const STANDING = [0.707, 0.943] as const;
const AT_HER_PLATE = [0.22, 0.968] as const;
const AT_THE_GATE = [0.704, 0.941] as const;
const WALKING_IN = [0.245, 0.812] as const;
const AT_THE_JARS = [0.549, 0.999] as const;
const HIS_CHAIR = [0.724, 0.999] as const;
const HER_CHAIR = [0.247, 0.986] as const;
const HIS_STRIDE = [0.644, 0.82] as const;
const HER_STRIDE = [0.297, 0.88] as const;

export const sam = {
  bite: art.layer('kitchen-sam-bite', STANDING),
  chew: art.layer('kitchen-sam-chew', STANDING),
  sleepy: art.layer('gate-sam-sleepy', AT_THE_GATE),
  yawn: art.layer('gate-sam-yawn', AT_THE_GATE),
  spoon: art.layer('night-sam-spoon', AT_THE_JARS),
  blink: art.layer('night-sam-blink', AT_THE_JARS),
  laugh: art.layer('table-sam-laugh', HIS_CHAIR),
  taste: art.layer('table-sam-taste', HIS_CHAIR),
  strides: [art.layer('park-sam-run-1', HIS_STRIDE), art.layer('park-sam-run-2', HIS_STRIDE)],
};

export const girl = {
  munch: art.layer('kitchen-girl-munch', AT_HER_PLATE),
  chew: art.layer('kitchen-girl-chew', AT_HER_PLATE),
  wave: art.layer('gate-girl-wave', WALKING_IN),
  waveLow: art.layer('gate-girl-wave-low', WALKING_IN),
  laugh: art.layer('table-girl-laugh', HER_CHAIR),
  smile: art.layer('table-girl-smile', HER_CHAIR),
  strides: [art.layer('park-girl-run-1', HER_STRIDE), art.layer('park-girl-run-2', HER_STRIDE)],
};

export const props = {
  crust: art.sprite('crust', [369, 194]),
  oats: art.sprite('oats-bowl', [344, 254]),
};

const YAWN_FITS = { w: 212.9, h: 437, ax: 0.5155, ay: 0.9921 };

export const bloopYawn = { ...art.sprite('bloop-yawn-big', [0, 0]), ...YAWN_FITS };
