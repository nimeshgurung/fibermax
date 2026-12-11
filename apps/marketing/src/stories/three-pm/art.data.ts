import { staticFile } from 'remotion';
import { ROOM, type Art, type Place } from '../../shared/storybook';

type Size = readonly [w: number, h: number];
type Anchor = readonly [ax: number, ay: number];

const FEET: Anchor = [0.5, 1];
const PAINTED = ROOM.width / 1024;

function art(name: string, [w, h]: Size, [ax, ay]: Anchor = FEET, unit = 1): Art {
  return { src: staticFile(`films/three-pm/${name}.webp`), w: w * unit, h: h * unit, ax, ay };
}

function standing([w, h]: Size, [left, top]: Size): Place {
  return { x: (left + w / 2) * PAINTED, y: (top + h) * PAINTED, scale: PAINTED };
}

const SET: Size = [ROOM.width, ROOM.height];
const CORNER: Anchor = [0, 0];

export const sets = {
  office: art('office', SET, CORNER),
  kitchen: art('kitchen', SET, CORNER),
  officeBright: art('office-bright', SET, CORNER),
  gutGrey: art('gut-grey', SET, CORNER),
  gutLit: art('gut-lit', SET, CORNER),
};

const DESK: Size = [613, 1025];
const COOK: Size = [403, 1100];
const BRIGHT: Size = [475, 1216];

export const priya = {
  slump: art('priya-slump', DESK),
  nod: art('priya-nod', DESK),
  coffee: art('priya-coffee', DESK),
  sip: art('priya-sip', DESK),
  phone: art('priya-phone', COOK),
  oats: art('priya-oats', COOK),
  bite: art('priya-bite', COOK),
  smile: art('priya-smile', BRIGHT),
  laugh: art('priya-laugh', BRIGHT),
};

export const priyaSpots = {
  desk: standing(DESK, [136, 478]),
  kitchen: standing(COOK, [278, 385]),
  bright: standing(BRIGHT, [221, 272]),
};

const SOLES = 0.986;

export const crewArt = {
  fuzz: {
    grey: art('fuzz-grey', [379, 431], [0.5, SOLES], 0.7),
    lit: art('fuzz-lit', [445, 414], [0.5, SOLES], 0.77),
  },
  noodle: {
    grey: art('noodle-grey', [332, 467], [0.5, SOLES], 0.61),
    lit: art('noodle-lit', [338, 459], [0.5, SOLES], 0.65),
  },
  bloop: {
    grey: art('bloop-grey', [261, 505], [0.5, SOLES], 0.81),
    lit: art('bloop-lit', [327, 485], [0.5, SOLES], 0.89),
  },
  wiggle: {
    grey: art('wiggle-grey', [312, 511], [0.5, SOLES], 0.62),
    lit: art('wiggle-lit', [325, 495], [0.5, SOLES], 0.67),
  },
  spike: {
    grey: art('spike-grey', [315, 430], [0.5, SOLES], 0.54),
    lit: art('spike-lit', [355, 407], [0.5, SOLES], 0.6),
  },
  pip: {
    grey: art('pip-grey', [413, 441], [0.5, SOLES], 0.54),
    lit: art('pip-lit', [435, 420], [0.5, SOLES], 0.6),
  },
};

export const spikeFlinch = art('spike-flinch', [333, 428], [0.5, SOLES], 0.54);

export const props = {
  bowl: art('bowl', [344, 254]),
  pot: art('pot', [372, 258]),
  beans: art('beans', [318, 242]),
  greens: art('greens', [318, 254]),
  toast: art('toast', [360, 225]),
  drop: art('drop', [110, 190]),
  splash: art('splash', [211, 107]),
  puddle: art('puddle', [244, 103], [0.5, 0.5]),
};
