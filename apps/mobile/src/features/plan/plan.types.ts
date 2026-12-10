import type { FoodColourName } from '@fibermax/design-system';

export type PlanTweak = {
  id: string;
  title: string;
  why: string;
  grams: number;
  kind: number;
  colour: FoodColourName | null;
  state: 'active' | 'habit';
  days: readonly boolean[];
  since?: number;
};

export type PlanState = {
  week: number;
  base: number;
  goal: number;
  habits: readonly PlanTweak[];
  tweaks: readonly PlanTweak[];
};

export type PlanPane = 'progress' | 'week';

export type RungKind = 'start' | 'habit' | 'you' | 'ghost' | 'goal';

export type Rung = {
  kind: RungKind;
  grams: number;
  tweak?: PlanTweak;
  reach?: number;
  pastGoal: boolean;
  x: number;
  y: number;
  middle: number;
};

export type Board = {
  rungs: readonly Rung[];
  height: number;
  road: string;
  walked: string;
  youY: number;
};
