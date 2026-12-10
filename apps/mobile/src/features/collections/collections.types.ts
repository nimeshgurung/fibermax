import type { FoodColourName } from '@fibermax/design-system';
import type { CataloguePlant } from '@/shared/plants';

export type SetSlot = {
  id: string;
  label: string;
  note?: string;
  science?: string;
  kind?: number;
};

export type CollectionSet = {
  id: 'bug' | 'fibre' | 'group' | 'colour';
  name: string;
  sub: string;
  of: (plant: CataloguePlant) => readonly string[];
  look: 'bug' | 'food' | 'colour';
  need: number;
  slots: readonly SetSlot[];
};

export type CollectedPlant = { plant: CataloguePlant; thisWeek: boolean };

export type CollectionsPane = 'foods' | 'sets';

type FillStatus = 'full' | 'part' | 'empty';

export type SlotFill = {
  count: number;
  need: number;
  full: boolean;
  part: boolean;
  status: FillStatus;
  latest: CataloguePlant | null;
};

export type SlotHue =
  { from: 'food'; colour: FoodColourName } | { from: 'family'; kind: number } | { from: 'deep' };

export type SlotFace =
  | { show: 'nothing' }
  | { show: 'unknown' }
  | { show: 'tick'; light: boolean }
  | { show: 'glyph'; kind: number; fade: FillStatus | 'faded' };

export type CircleKind = 'solid' | 'full' | 'part' | 'ringed' | 'dashed';
