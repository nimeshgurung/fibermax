import type { MascotPose } from '../../shared/mascot';

type HeroStage = {
  pose: MascotPose;
  caption: string;
  label: string;
};

export const heroStages: readonly HeroStage[] = [
  { pose: 'tired', caption: 'Your gut is a little world.', label: 'Max, grey and sleepy' },
  { pose: 'open', caption: 'Every bite of fibre adds colour.', label: 'Max, waking up' },
  { pose: 'joy', caption: 'Max is glowing.', label: 'Max, bright and happy' },
];

export const flowerSpots = [
  { left: 8, bottom: 20, size: 1.1 },
  { left: 22, bottom: 12, size: 0.8 },
  { left: 33, bottom: 26, size: 0.6 },
  { left: 68, bottom: 24, size: 0.65 },
  { left: 79, bottom: 11, size: 0.9 },
  { left: 91, bottom: 21, size: 1.05 },
  { left: 15, bottom: 33, size: 0.5 },
  { left: 86, bottom: 34, size: 0.5 },
] as const;
