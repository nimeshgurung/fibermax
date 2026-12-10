import type { MascotPose } from '@fibermax/design-system';

const TIRED_BELOW_SHARE = 0.2;
const TOAST_BELOW_SHARE = 0.2;
const BETTER_BELOW_SHARE = 0.55;
const SMALL_BITE_GRAMS = 2;

export type MaxReaction = 'poked' | 'newPlant' | 'fed' | null;

type MoodInput = {
  grams: number;
  goal: number;
  reaction: MaxReaction;
  lastGrams: number;
};

const reactionLines = {
  poked: 'Hee. That tickles.',
  newPlant: 'Mmm. A new crowd moved in.',
  fed: 'That hit the spot!',
} as const;

function restingLine(share: number): string {
  if (share < TOAST_BELOW_SHARE) return 'I’m running on toast.';
  if (share < BETTER_BELOW_SHARE) return 'Better. Keep it coming.';
  if (share < 1) return 'Now we’re talking.';
  return 'I feel amazing.';
}

function reactionLine(reaction: MaxReaction, lastGrams: number): string | null {
  if (reaction === null) return null;
  if (reaction !== 'poked' && lastGrams < SMALL_BITE_GRAMS) return 'Barely a nibble.';
  return reactionLines[reaction];
}

export function maxMood({ grams, goal, reaction, lastGrams }: MoodInput) {
  const share = grams / Math.max(1, goal);
  const pose: MascotPose = share >= 1 ? 'joy' : share < TIRED_BELOW_SHARE ? 'tired' : 'idle';
  return { pose, line: reactionLine(reaction, lastGrams) ?? restingLine(share) };
}
