import { interpolate } from 'remotion';
import { easeOut, hop, ramp, settle, shown } from './motion.utils';
import type { BookState, CaptionState, MaxState, TableauState } from './no-guilt.types';
import { beat, captions } from './timeline.constants';

function worldAt(frame: number): number {
  if (frame < beat.busyStarts) return ramp(frame, [beat.plateLands, 80], [0.3, 1]);
  if (frame < beat.feast + 40) return ramp(frame, [128, 190], [1, 0.04]);
  return ramp(frame, [beat.endCard, beat.endCard + 30], [0.95, 1]);
}

function mondayMax(frame: number): MaxState {
  const bounce = hop(frame, beat.plateLands + 8, 13, 150);
  const fade = ramp(frame, [100, 118], [1, 0]);
  return {
    pose: frame < beat.plateLands + 8 ? 'open' : 'joy',
    lift: bounce.lift * fade,
    squash: bounce.squash * fade,
    tilt: Math.sin(frame / 7) * 4 * fade,
    grey: 0,
  };
}

function quietMax(frame: number): MaxState {
  const asleep = ramp(frame, [beat.tentNap, beat.tentNap + 20]);
  const sway = Math.sin(frame / 22) * 2.5 * (1 - asleep);
  return {
    pose: frame < 165 ? 'idle' : 'tired',
    lift: 0,
    squash: Math.sin(frame / 15) * 0.018 * asleep,
    tilt: sway - 5 * asleep,
    grey: ramp(frame, [135, 190]),
  };
}

function wakingMax(frame: number): MaxState {
  const jolt = frame < beat.bookFlies ? Math.max(0, Math.sin(((frame - 466) / 8) * Math.PI)) : 0;
  return {
    pose: frame < beat.bookFlies ? 'tired' : 'open',
    lift: jolt * 24,
    squash: ramp(frame, [beat.gulp, beat.feast]) * 0.11,
    tilt: -5 * (1 - ramp(frame, [beat.bookFlies, beat.gulp])),
    grey: 1,
  };
}

function feastingMax(frame: number): MaxState {
  const leap = hop(frame, beat.feast, 26, 280);
  const after = hop(frame, beat.feast + 26, 11, 70 * ramp(frame, [beat.feast + 34, 566], [1, 0.2]));
  const bounce = frame < beat.feast + 26 ? leap : after;
  return {
    pose: 'joy',
    lift: bounce.lift,
    squash: bounce.squash,
    tilt: Math.sin(frame / 6) * 5,
    grey: ramp(frame, [beat.feast, beat.feast + 20], [1, 0]),
  };
}

function morningMax(frame: number): MaxState {
  return frame < beat.feast ? wakingMax(frame) : feastingMax(frame);
}

function endMax(frame: number): MaxState {
  const bounce = hop(frame, beat.endCard + 26, 16, 46);
  return { pose: 'joy', lift: bounce.lift, squash: bounce.squash, tilt: 0, grey: 0 };
}

function maxAt(frame: number): MaxState {
  if (frame < beat.busyStarts) return mondayMax(frame);
  if (frame < beat.morning) return quietMax(frame);
  if (frame < beat.endCard) return morningMax(frame);
  return endMax(frame);
}

function bookAt(frame: number, fps: number): BookState {
  const firstPage = ramp(frame, [205, 228]);
  const secondPage = ramp(frame, [238, 260]);
  return {
    show: frame >= beat.bookRises ? 1 : 0,
    rise: Math.min(1, settle(frame, beat.bookRises, fps, 13)),
    tent: ramp(frame, [beat.tentNap, beat.tentNap + 22]),
    flip: frame < 232 ? firstPage : secondPage,
    fly: interpolate(frame, [beat.bookFlies, beat.bookFlies + 26], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  };
}

function captionsAt(frame: number): CaptionState[] {
  const list: CaptionState[] = [
    { text: captions.busy, appear: shown(frame, 150, 258), light: false },
    { text: captions.noScore, appear: shown(frame, 318, 404), light: true },
    { text: captions.feast, appear: shown(frame, 528, beat.endCard + 6), light: false },
    { text: captions.moral, appear: ramp(frame, [600, 618]), light: false },
  ];
  return list.filter((caption) => caption.appear > 0);
}

function berriesAt(frame: number): number[] {
  return [0, 1, 2, 3, 4].map((index) => {
    const start = beat.firstBerry + index * 7;
    return interpolate(frame, [start, start + 26], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  });
}

export function stateAt(frame: number, fps: number): TableauState {
  const feastBloom = interpolate(frame, [beat.feast + 2, beat.feast + 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const plates = settle(frame, beat.plateLands, fps, 12) + settle(frame, 30, fps, 12);
  const leaving = ramp(frame, [beat.busyStarts, 142], [1, 0]);
  return {
    clock: frame,
    world: worldAt(frame),
    bloom: feastBloom > 0 && feastBloom < 1 ? feastBloom : 0,
    bloomWorld: 0.95,
    dusk: Math.min(ramp(frame, [beat.nightFalls, 300]), ramp(frame, [beat.morning, 440], [1, 0])),
    max: maxAt(frame),
    book: bookAt(frame, fps),
    snooze: Math.min(ramp(frame, [318, 334]), ramp(frame, [446, 458], [1, 0])),
    foods: ramp(frame, [beat.foodsPop, 92]) * leaving,
    plate: plates * leaving,
    berries: berriesAt(frame),
    gulp: ramp(frame, [beat.gulp - 4, beat.feast + 2]),
    burst: interpolate(frame, [beat.feast + 2, beat.feast + 54], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
    week: {
      today: ramp(frame, [130, 160]) + ramp(frame, [beat.morning, beat.morning + 24]),
      monday: settle(frame, beat.mondayMarked, fps, 10),
      wednesday: settle(frame, beat.feast + 22, fps, 9),
    },
    captions: captionsAt(frame),
    brand: settle(frame, beat.endCard + 12, fps, 14),
  };
}
