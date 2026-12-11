import type { TallyFood, Tweak } from '@fibermax/api-contract';

type Pace = 1 | 2 | 3;

export type UsualFood = TallyFood & { meal?: number };

export type Profile = {
  onboarded: boolean;
  said: string;
  foods: readonly UsualFood[];
  baseGrams: number;
  goalGrams: number;
  tweaks: readonly Tweak[];
  pace: Pace;
  talksBack: boolean;
};
