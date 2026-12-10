import type { PaletteName } from '@fibermax/design-system/tokens';
import type { FoodGlyphName } from '../food';

export type Step = 'problem' | 'myth' | 'fact' | 'fix' | 'outcome';

export type FoodItem = {
  food: FoodGlyphName;
  family: number;
  label: string;
  grams: number;
};

export type Visual =
  | { kind: 'meter'; grams: number }
  | { kind: 'adds'; items: readonly FoodItem[] }
  | { kind: 'swap'; from: FoodItem; to: FoodItem }
  | { kind: 'weeks'; grams: readonly number[] }
  | { kind: 'pairs'; items: readonly FoodItem[] }
  | { kind: 'chips'; items: readonly FoodItem[] };

export type SlideSpec = {
  step: Step;
  headline: string;
  line?: string;
  visual?: Visual;
};

export type CarouselSpec = {
  id: string;
  title: string;
  palette: PaletteName;
  slides: readonly SlideSpec[];
};
