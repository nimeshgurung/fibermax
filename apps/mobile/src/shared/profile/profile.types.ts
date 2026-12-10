import type { TallyFood, Tweak } from '@fibermax/api-contract';

type Pace = 1 | 2 | 3;

export type Profile = {
  onboarded: boolean;
  said: string;
  foods: readonly TallyFood[];
  baseGrams: number;
  goalGrams: number;
  tweaks: readonly Tweak[];
  pace: Pace;
  talksBack: boolean;
};
