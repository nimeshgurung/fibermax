import type { KeyframePlay } from '@fibermax/design-system';

type Track = { offsets: readonly number[]; values: readonly number[] };

const track = (offsets: readonly number[], values: readonly number[]): Track => ({
  offsets,
  values,
});

export const rungPop = {
  play: { length: 'burst', easing: 'burst' } satisfies KeyframePlay,
  scale: track([0, 0.5, 0.75, 1], [0.2, 1.22, 0.94, 1]),
  opacity: track([0, 0.5, 1], [0, 1, 1]),
};

export const rungLabelIn = {
  play: { length: 'rise', easing: 'arrive' } satisfies KeyframePlay,
  opacity: track([0, 1], [0, 1]),
  shift: track([0, 1], [-10, 0]),
};

export const numberSettle = {
  count: { length: 'tally', easing: 'cssEaseInOut' } satisfies KeyframePlay,
  bump: { length: 'reveal', easing: 'snap' } satisfies KeyframePlay,
  scale: track([0, 0.5, 1], [1, 1.14, 1]),
};

export const halo = {
  scale: track([0, 0.7, 1], [1, 1.32, 1.32]),
  opacity: track([0, 0.7, 1], [0.9, 0, 0]),
};

export const paneSwap = {
  out: { length: 'glance', easing: 'cssEaseIn' } satisfies KeyframePlay,
  in: { length: 'swap', easing: 'glide' } satisfies KeyframePlay,
  outShift: 18,
  inShift: 22,
};

export const dayPop = {
  play: { length: 'burst', easing: 'burst' } satisfies KeyframePlay,
  scale: track([0, 0.42, 0.7, 1], [0.4, 1.32, 0.9, 1]),
};

export const dayUntick = {
  play: { length: 'nudge', easing: 'snap' } satisfies KeyframePlay,
  scale: track([0, 1], [0.85, 1]),
};

export const sparkBurst = {
  count: 9,
  easing: 'glide',
  minLength: 520,
  extraLength: 160,
  minReach: 24,
  extraReach: 12,
  jitter: 0.2,
  startScale: 1.2,
  endScale: 0.2,
} as const;

export const plusFloat = {
  play: { length: 'celebration', easing: 'glide' } satisfies KeyframePlay,
  rise: track([0, 0.3, 1], [10, -4, -22]),
  scale: track([0, 0.3, 1], [0.5, 1.08, 1]),
  opacity: track([0, 0.3, 1], [0, 1, 0]),
};

export const cardNudge = {
  play: { length: 'swap', easing: 'cssEaseOut' } satisfies KeyframePlay,
  scale: track([0, 0.5, 1], [1, 1.012, 1]),
};

export const habitFlip = {
  wait: 'pause',
  away: { length: 'flip', easing: 'flipAway' } satisfies KeyframePlay,
  back: { length: 'burst', easing: 'glide' } satisfies KeyframePlay,
  awayTurn: track([0, 1], [0, 90]),
  backTurn: track([0, 0.65, 1], [-90, 10, 0]),
  perspective: 900,
  thenProgress: 'linger',
  thenPop: 360,
} as const;

export const popoverOpen = {
  play: { length: 'unveil', easing: 'unfold' } satisfies KeyframePlay,
  scale: track([0, 0.55, 0.8, 1], [0.18, 1.025, 0.995, 1]),
  opacity: track([0, 0.55, 1], [0, 1, 1]),
  lineDelay: 110,
  lineLength: 300,
  lineRise: 4,
  tile: { length: 'rise', easing: 'burst' } satisfies KeyframePlay,
  tileScale: track([0, 0.5, 1], [0.9, 1.06, 1]),
};

export const popoverClose = {
  play: { length: 'dismiss', easing: 'fold' } satisfies KeyframePlay,
  scale: track([0, 1], [1, 0.6]),
  opacity: track([0, 1], [1, 0]),
};
