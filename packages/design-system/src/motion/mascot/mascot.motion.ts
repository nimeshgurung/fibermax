import { stagger } from '../../tokens';

export const mascotKick = {
  wordHit: 0.9,
  shutter: 1.2,
  poke: -2.2,
  swallow: -2.4,
  landing: -1.6,
} as const;

export const mascotHop = {
  poke: 260,
  joy: 430,
  joyEcho: 360,
} as const;

export const chewBeats: readonly { at: number; kick: number }[] = [
  { at: 0, kick: mascotKick.swallow },
  { at: stagger.beat, kick: -2 },
  { at: 490, kick: mascotKick.landing },
];

export const mascotTransformOrigin = '50% 96%';
