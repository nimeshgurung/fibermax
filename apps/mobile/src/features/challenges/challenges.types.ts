import type { FoodColourName } from '@fibermax/design-system';

export type ChallengeId = 'gut' | 'league' | 'steady' | 'creator';

export type CreatorId = 'bean' | 'rainbow' | 'bifido';

export type Friend = { name: string; kind: number };

export type WeekDay = {
  index: number;
  key: string;
  letter: string;
  name: string;
  date: number;
  grams: number;
  hasPulses: boolean;
};

export type Ranked = {
  name: string;
  count: number;
  kind: number;
  me: boolean;
  rank: number;
};

export type DayMark = 1 | 0 | null;

export type DaysRow = {
  name: string;
  kind: number;
  days: readonly DayMark[];
  me: boolean;
};

export type RainbowColour = { id: FoodColourName; label: string; food: string };

export type CreatorChallenge = {
  id: CreatorId;
  title: string;
  kind: number;
  when: string;
  goal: string;
  joinedCount: number;
  finishedCount: number;
  need: number;
  line: string;
};

export type ChallengesState = {
  joined: Readonly<Record<ChallengeId | CreatorId, boolean>>;
  leagueCounts: Readonly<Record<string, number>>;
  leaguePreview: boolean;
  freshCount: number | null;
  steadyMeals: number;
  gutTotal: number;
  gutMeals: number;
  gutMine: number;
  beanExtra: readonly number[];
  beanToday: number | null;
  finished: Readonly<Record<CreatorId, boolean>>;
};

export type Hero = { text: string; pose: 'idle' | 'joy'; beat: number };
