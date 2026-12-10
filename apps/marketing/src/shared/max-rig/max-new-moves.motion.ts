import {
  at,
  blinks,
  bodyParams,
  both,
  jump,
  kickEars,
  smooth,
  squash,
  stepBody,
  wave,
} from './max-body.motion';
import type { MoveSpec, MoveStep } from './max-rig.types';

const waitHopeful: MoveStep = ({ body }, t) => {
  body.lx.t = 1.5 * wave(1 / 3, t);
  body.ly.t = -6.5;
  at(body, t, 0.9, () => {
    jump(body, 200);
  });
  at(body, t, 2.2, () => {
    kickEars(body, -4);
  });
  body.bend.t = 0.02 * wave(1 / 3, t);
  stepBody(body, both(-0.12 + 0.03 * wave(2 / 3, t)));
  return {
    ...bodyParams(body, t),
    mouthSrc: 1,
    mouth: 0.18,
    mouthW: 0.95,
    lid: both(blinks(t, [2.5])),
    lidLow: both(0.12),
  };
};

const dance: MoveStep = ({ body }, t) => {
  const sway = wave(1, t);
  const beat = 0.5 - 0.5 * Math.cos(4 * Math.PI * t);
  body.bend.t = 0.07 * sway;
  body.lx.t = 4 * sway;
  stepBody(body, [0.32 * wave(1, t, 0.6), -0.32 * wave(1, t, 0.6)]);
  const base = bodyParams(body, t);
  return {
    ...base,
    lift: 16 * beat,
    shift: 18 * sway,
    b: 'joy',
    mix: 1,
  };
};

const doze: MoveStep = ({ body }, t) => {
  const nod = 0.5 - 0.5 * Math.cos(Math.PI * t);
  body.bend.t = 0.04 * nod;
  body.sq.t = -0.02 * nod;
  stepBody(body, both(0.1 + 0.06 * nod));
  return {
    ...bodyParams(body, t, 0.02),
    a: 'tired',
    lid: both(0.9 + 0.08 * nod),
  };
};

const wake: MoveStep = ({ body }, t) => {
  at(body, t, 0.35, () => {
    jump(body, 330);
    kickEars(body, -6);
    body.ly.t = -3;
  });
  at(body, t, 1.2, () => (body.ly.t = 0));
  stepBody(body, both(0.1 * (1 - smooth(0.3, 0.5, t))));
  const open = smooth(0.32, 0.42, t);
  return {
    ...bodyParams(body, t, 0.02),
    a: 'tired',
    b: 'joy',
    mix: smooth(0.46, 0.52, t),
    lid: both(0.9 * (1 - open)),
  };
};

const bow: MoveStep = ({ body }, t) => {
  const down = smooth(0.25, 0.7, t) * (1 - smooth(1.45, 1.9, t));
  body.ly.t = 6 * down;
  stepBody(body, both(0.55 * down));
  const base = bodyParams(body, t);
  const [sx, sy] = squash(0, 1 - 0.035 * down);
  return {
    ...base,
    sq: [sx, sy - 0.015 * down],
    lidLow: both(0.55 * smooth(0.4, 0.7, t) * (1 - smooth(1.5, 1.75, t))),
    mouthSrc: 1,
    mouth: 0.22 * down,
  };
};

const duck: MoveStep = ({ body }, t) => {
  const cover = smooth(0.08, 0.16, t) * (1 - smooth(0.95, 1.25, t));
  at(body, t, 0.08, () => {
    body.sq.v -= 3;
    body.lx.t = -3;
  });
  at(body, t, 1.0, () => {
    body.lx.t = 0;
    kickEars(body, -8);
  });
  body.bend.t = -0.05 * cover;
  stepBody(body, both(0.42 * cover));
  const base = bodyParams(body, t);
  return {
    ...base,
    sq: squash(body.sq.x, 1 - 0.05 * cover),
    lid: both(Math.max(0.85 * cover, blinks(t, [1.6]))),
    lidLow: both(0.45 * cover),
    mouthSrc: 1,
    mouth: 0.25 * cover,
    mouthW: 0.8,
  };
};

const conduct: MoveStep = ({ body }, t) => {
  const stroke = wave(1, t);
  at(body, t, 0, () => {
    kickEars(body, -3);
  });
  at(body, t, 1, () => {
    kickEars(body, -3);
  });
  body.bend.t = 0.035 * stroke;
  body.lx.t = 5 * stroke;
  body.ly.t = -2;
  stepBody(body, [0.14 * wave(1, t, Math.PI / 2), -0.38 * stroke]);
  return {
    ...bodyParams(body, t),
    lift: 6 * Math.max(0, wave(2, t)),
    lidLow: both(0.28),
    lid: both(blinks(t, [1.45])),
  };
};

const hop: MoveStep = ({ body }, t) => {
  at(body, t, 0.04, () => {
    jump(body, 260);
  });
  stepBody(body);
  return bodyParams(body, t);
};

const trophy: MoveStep = ({ body }, t) => {
  at(body, t, 0.15, () => (body.sq.t = -0.1));
  at(body, t, 0.4, () => {
    body.sq.t = 0;
    jump(body, 450);
  });
  at(body, t, 1.35, () => {
    body.ly.t = -8;
    body.lx.t = 1;
  });
  body.bend.t = -0.03 * smooth(1.4, 1.9, t);
  stepBody(body, both(-0.14 * smooth(1.35, 1.7, t)));
  return {
    ...bodyParams(body, t),
    b: 'joy',
    mix: smooth(0.45, 0.55, t) * (1 - smooth(1.3, 1.5, t)),
    lidLow: both(0.32 * smooth(1.4, 1.7, t)),
    mouthSrc: 1,
    mouth: 0.3 * smooth(1.4, 1.7, t),
    mouthW: 1.05,
  };
};

export const newMoves = {
  waitHopeful: { seconds: 3, loop: true, step: waitHopeful },
  dance: { seconds: 2, loop: true, step: dance },
  doze: { seconds: 4, loop: true, step: doze },
  wake: { seconds: 2, loop: false, step: wake },
  bow: { seconds: 2.5, loop: false, step: bow },
  duck: { seconds: 2, loop: false, step: duck },
  conduct: { seconds: 2, loop: true, step: conduct },
  hop: { seconds: 0.7, loop: true, step: hop },
  trophy: { seconds: 3, loop: false, step: trophy },
} satisfies Record<string, MoveSpec>;
