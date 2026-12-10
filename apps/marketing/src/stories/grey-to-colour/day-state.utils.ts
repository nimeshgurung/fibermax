import { Easing, interpolate } from 'remotion';
import { foodAt } from './food.motion';
import type { FoodState } from './food.motion';
import { maxAt } from './max.motion';
import type { MaxState } from './max.motion';
import { beats, colourEvents, dawnLevels, timeLabels } from './timeline.constants';
import type { Levels } from './timeline.constants';
import { maxColour } from './world-colors.utils';

type Paint = { base: Levels; top: Levels; reveal: number };

type TimeLabel = { text: string; opacity: number };

export type DayState = {
  frame: number;
  paint: Paint;
  sun: number;
  moon: number;
  cloud: number;
  max: MaxState;
  maxTint: number;
  night: number;
  food: FoodState | undefined;
  label: TimeLabel | undefined;
  endCard: number;
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const soft = Easing.bezier(0.45, 0, 0.25, 1);

function mixLevels(from: Levels, to: Levels, amount: number): Levels {
  const at = (key: keyof Levels) => from[key] + (to[key] - from[key]) * amount;
  return {
    sky: at('sky'),
    land: at('land'),
    bloom: at('bloom'),
    dusk: at('dusk'),
    fade: at('fade'),
    night: at('night'),
  };
}

function blend(kind: 'paint' | 'drift', base: Levels, target: Levels, progress: number): Paint {
  if (kind === 'paint') return { base, top: target, reveal: progress };
  const drifted = mixLevels(base, target, soft(progress));
  return { base: drifted, top: drifted, reveal: 0 };
}

function paintAt(frame: number): Paint {
  let base = dawnLevels;
  for (const event of colourEvents) {
    const target = { ...base, ...event.to };
    const progress = interpolate(frame, [event.start, event.start + event.duration], [0, 1], clamp);
    if (progress < 1) return blend(event.kind, base, target, progress);
    base = target;
  }
  return { base, top: base, reveal: 0 };
}

function labelAt(frame: number): TimeLabel | undefined {
  const cue = timeLabels.find(([start, end]) => frame >= start && frame < end);
  if (!cue) return undefined;
  const [start, end, text] = cue;
  const opacity = interpolate(frame, [start, start + 12, end - 12, end], [0, 1, 1, 0], clamp);
  return { text, opacity };
}

export function dayAt(frame: number): DayState {
  const paint = paintAt(frame);
  const lead = mixLevels(paint.base, paint.top, Math.min(1, paint.reveal * 2.5));
  return {
    frame,
    paint,
    sun: interpolate(frame, [0, beats.nightStart + 30], [0.06, 1.04], clamp),
    moon: interpolate(frame, [beats.nightStart + 10, beats.total], [0, 1], {
      ...clamp,
      easing: Easing.bezier(0.33, 1, 0.68, 1),
    }),
    cloud: interpolate(
      frame,
      [beats.dipStart - 6, beats.dipStart + 44, beats.snack + 4, beats.snack + 50],
      [0, 1, 1, 2],
      { ...clamp, easing: soft },
    ),
    max: maxAt(frame),
    maxTint: maxColour(lead),
    night: lead.night,
    food: foodAt(frame),
    label: labelAt(frame),
    endCard: interpolate(frame, [beats.endCard, beats.endCard + 30], [0, 1], clamp),
  };
}
