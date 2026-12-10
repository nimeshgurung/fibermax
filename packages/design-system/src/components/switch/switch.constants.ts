import { space } from '../../tokens';

const TRACK_WIDTH = 51;
const TRACK_HEIGHT = 31;
const KNOB_INSET = space.xxxs;
const KNOB_SIZE = TRACK_HEIGHT - KNOB_INSET * 2;

export const switchGeometry = {
  trackWidth: TRACK_WIDTH,
  trackHeight: TRACK_HEIGHT,
  knobInset: KNOB_INSET,
  knobSize: KNOB_SIZE,
  travel: TRACK_WIDTH - KNOB_SIZE - KNOB_INSET * 2,
  stretch: space.xs,
} as const;

export type SwitchGeometry = typeof switchGeometry;
