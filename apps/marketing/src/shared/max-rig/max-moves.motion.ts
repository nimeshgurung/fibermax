import {
  at,
  blinks,
  bodyParams,
  both,
  bump,
  clamp,
  jump,
  kickEars,
  lerp,
  smooth,
  stepBody,
  STEP,
  wave,
  within,
} from './max-body.motion';
import type { MoveSpec, MoveStep } from './max-rig.types';

const LOOKS = [
  [0, 0, 0],
  [5, -1, 2],
  [-6, 1, 4.3],
  [0, -7, 6.1],
  [0, 0, 8],
  [6, 3, 9.8],
  [0, 0, 11.2],
] as const;

const idle: MoveStep = ({ body }, t) => {
  for (const [x, y, time] of LOOKS) {
    at(body, t, time, () => {
      body.lx.t = x;
      body.ly.t = y;
    });
  }
  at(body, t, 4.9, () => (body.ears[0].v -= 11));
  at(body, t, 8.7, () => (body.ears[1].v -= 13));
  at(body, t, 6.1, () => (body.sq.v += 1.2));
  body.bend.t = 0.035 * wave(1 / 6, t) - 0.02 * within(6.1, 8, t);
  stepBody(body, [0.04 * wave(1 / 6, t), 0.04 * wave(1 / 4, t, 2)]);
  const lid = blinks(t, [1.1, 3.6, 3.86, 7.4, 10.4]) + (body.ly.x > 2 ? 0.12 : 0);
  return { ...bodyParams(body, t), lid: both(lid) };
};

const cheer: MoveStep = ({ body }, t) => {
  at(body, t, 0.25, () => {
    body.sq.t = -0.13;
    body.ears[0].t = 0.2;
  });
  at(body, t, 0.5, () => {
    body.sq.t = 0;
    jump(body, 470);
  });
  at(body, t, 1.18, () => {
    jump(body, 330);
  });
  at(body, t, 1.95, () => (body.bend.v += 1.4));
  at(body, t, 2.2, () => (body.bend.v -= 1.6));
  at(body, t, 2.45, () => (body.bend.v += 0.9));
  stepBody(body, both(0.22 * within(0.25, 0.5, t)));
  const mix = smooth(0.55, 0.68, t) * (1 - smooth(2.85, 3.1, t));
  const lid = smooth(0.25, 0.4, t) * 0.35 * (1 - smooth(0.45, 0.55, t)) + blinks(t, [3.3]);
  return { ...bodyParams(body, t), b: 'joy', mix, lid: both(lid) };
};

const MUNCH_FOOD: readonly [number, number] = [470, 60];

function trackFood(look: { lx: { t: number }; ly: { t: number } }, t: number): void {
  const u = clamp(t / 0.75);
  const fx = lerp(MUNCH_FOOD[0], 240, u);
  const fy = lerp(MUNCH_FOOD[1], 301, u) - Math.sin(Math.PI * u) * 110 * (1 - u);
  const d = Math.hypot(fx - 240, fy - 263) || 1;
  look.lx.t = ((fx - 240) / d) * 7;
  look.ly.t = ((fy - 263) / d) * 6;
}

const munch: MoveStep = ({ body }, t) => {
  if (t < 0.78) trackFood(body, t);
  at(body, t, 0.78, () => {
    body.sq.v -= 2.6;
    body.lx.t = 0;
    body.ly.t = 2;
  });
  at(body, t, 2.35, () => (body.ly.t = -4));
  at(body, t, 2.9, () => {
    jump(body, 420);
    body.ly.t = 0;
  });
  body.bend.t = 0.05 * smooth(0.2, 0.6, t) * (1 - smooth(0.75, 0.95, t));
  const chew = within(0.9, 2.3, t) * (0.5 - 0.5 * Math.cos(2 * Math.PI * (t - 0.9) * 2.9));
  body.sq.t = 0.025 * chew;
  stepBody(body, both(0.06 * chew));
  const open = smooth(0.35, 0.7, t) * (1 - smooth(0.76, 0.86, t)) * 1.3;
  const gulp = clamp((t - 2.35) / 0.45);
  const low = 0.52 * smooth(0.95, 1.1, t) * (1 - smooth(2.2, 2.35, t));
  return {
    ...bodyParams(body, t),
    mouthSrc: 1,
    mouth: Math.max(open, chew * 0.32),
    mouthW: open > 0.05 ? 1.05 : 0.9,
    puff: smooth(0.78, 0.9, t) * (1 - smooth(2.3, 2.5, t)) * (0.8 - 0.35 * chew),
    gulp: [lerp(300, 440, gulp), Math.sin(Math.PI * gulp)],
    b: 'joy',
    mix: smooth(2.95, 3.05, t) * (1 - smooth(3.9, 4.15, t)),
    lid: both(blinks(t, [4.5])),
    lidLow: both(low),
  };
};

const hello: MoveStep = ({ body }, t) => {
  const w = smooth(0.35, 0.55, t) * (1 - smooth(2.1, 2.4, t));
  at(body, t, 0.15, () => {
    jump(body, 240);
  });
  body.bend.t = -0.05 * w;
  stepBody(body, [0.1 * w, w * (-0.2 + 0.3 * wave(2.4, t - 0.35))]);
  return {
    ...bodyParams(body, t),
    mouthSrc: 1,
    mouth: 0.42 * w,
    mouthW: 1.08,
    lid: both(blinks(t, [3.1])),
    lidLow: both(0.3 * w),
  };
};

const spin: MoveStep = (state, t) => {
  const { body } = state;
  const turn = 2 * Math.PI * smooth(0.52, 1.14, t);
  const speed = (turn - state.prev) / STEP;
  state.prev = turn;
  at(body, t, 0.18, () => {
    body.sq.t = -0.13;
    body.lx.t = -6;
  });
  at(body, t, 0.46, () => {
    body.sq.t = 0;
    jump(body, 560);
    body.lx.t = 0;
  });
  at(body, t, 2.2, () => (body.bend.v += 1.1));
  const fling = clamp(Math.abs(speed) / 14) * 0.45;
  stepBody(body, both(fling + 0.2 * within(0.18, 0.46, t)));
  return {
    ...bodyParams(body, t),
    real: 1,
    turn,
    blur: Math.abs(speed) * 1.44,
    b: 'joy',
    mix: smooth(0.9, 1.0, t) * (1 - smooth(2.45, 2.7, t)),
    lid: both(blinks(t, [3.0])),
  };
};

function syllables(): (readonly [number, number, number, boolean])[] {
  let seed = 11;
  const rand = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const out: (readonly [number, number, number, boolean])[] = [];
  let t = 0.4;
  while (t < 5.1) {
    const count = 2 + Math.floor(rand() * 6);
    for (let k = 0; k < count; k++) {
      const length = 0.11 + rand() * 0.1;
      out.push([t, length, 0.6 + rand() * 0.4, rand() < 0.3]);
      t += length + 0.02 + (k % 3 === 2 ? 0.08 : 0);
    }
    t += 0.25 + rand() * 0.3;
  }
  return out;
}

const SYLLABLES = syllables();

const talk: MoveStep = ({ body }, t) => {
  let amp = 0;
  let round = 0;
  for (const [start, length, loud, stressed] of SYLLABLES) {
    const level = bump(start, start + length, t) * loud;
    if (level > amp) [amp, round] = [level, stressed ? 1 : 0];
    if (stressed)
      at(body, t, start, () => {
        kickEars(body, -3.5);
      });
  }
  for (const [x, time] of [
    [-3, 1.2],
    [3, 2.6],
    [0, 4.1],
  ] as const) {
    at(body, t, time, () => (body.lx.t = x));
  }
  body.bend.t = 0.025 * Math.sin(t * 2.3) + 0.01 * amp;
  stepBody(body);
  return {
    ...bodyParams(body, t),
    mouthSrc: 1,
    mouth: 0.12 + 0.8 * amp,
    mouthW: 1 - 0.22 * round * amp,
    lid: both(blinks(t, [1.85, 4.35, 5.5])),
  };
};

export const portedMoves = {
  idle: { seconds: 12, loop: true, step: idle },
  cheer: { seconds: 3.6, loop: false, step: cheer },
  munch: { seconds: 5, loop: false, step: munch },
  wave: { seconds: 4, loop: false, step: hello },
  spin: { seconds: 3.4, loop: false, step: spin },
  talk: { seconds: 6, loop: false, step: talk },
} satisfies Record<string, MoveSpec>;
