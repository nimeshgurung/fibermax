import type { TallyFood, Tweak } from '@fibermax/api-contract';
import type { MascotHandle, MascotPose } from '@fibermax/design-system';
import type { ColonyMeal } from '../onboarding.constants';
import type { RefObject } from 'react';
import type { SharedValue } from 'react-native-reanimated';
import type { SheetStop } from '../onboarding.motion';

type StepName = 'ask' | 'tally' | 'tweaks' | 'plan' | 'join' | 'pace' | 'trouble';

export type ScenePlus = { key: number; grams: number };

type HeadName = 'none' | 'tally';

type Trouble = 'tally' | 'tweaks';

export type SpokenWord = {
  key: string;
  text: string;
  food: number | null;
  hit: boolean;
  gone?: boolean;
};

export type ScenePoint = { x: number; y: number };

export type ScenePlace = ScenePoint & { k: number; rot: number };

export type SceneRect = ScenePoint & { width: number; height: number };

export type SceneLook = {
  line: string;
  pose: MascotPose;
  listening: boolean;
  thinking: boolean;
  step: StepName | null;
  trouble: Trouble;
  head: HeadName;
  typing: boolean;
  review: boolean;
  words: readonly SpokenWord[];
  picked: boolean;
  colony: readonly ColonyMeal[];
  burst: ScenePoint | null;
  progress: number;
  chips: readonly TallyFood[];
  tallyGrams: number;
  pluses: readonly ScenePlus[];
  dayKnown: boolean;
  meal: number;
  guide: boolean;
  cards: readonly Tweak[];
};

export type ChipHandle = {
  lift: (from: SceneRect, to: ScenePlace) => Promise<void>;
  move: (to: ScenePlace, ms: number) => Promise<void>;
  eat: (mouth: ScenePoint) => Promise<void>;
  pulse: () => Promise<void>;
  fade: () => Promise<void>;
  place: () => ScenePlace;
  width: () => number;
};

export type CardHandle = {
  deal: (from: ScenePlace, fromWidth: number, top: number, dir: number) => Promise<void>;
  shrink: (to: ScenePoint) => Promise<void>;
  fade: () => Promise<void>;
  fly: (to: ScenePoint) => Promise<void>;
  height: () => number;
};

export type Scene = {
  look: SceneLook;
  patch: (change: Partial<SceneLook>) => void;
  still: boolean;
  sheet: SharedValue<number>;
  ceiling: SharedValue<number>;
  hop: SharedValue<number>;
  level: SharedValue<number>;
  moveSheet: (stop: SheetStop) => void;
  maxRef: RefObject<MascotHandle | null>;
  chips: RefObject<(ChipHandle | null)[]>;
  cards: RefObject<(CardHandle | null)[]>;
  wordRects: RefObject<(SceneRect | null)[]>;
  planTab: RefObject<ScenePoint | null>;
  noteWord: (index: number, rect: SceneRect) => void;
  notePlanTab: (point: ScenePoint) => void;
  screenHeight: number;
};
