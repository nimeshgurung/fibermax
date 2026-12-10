import type { FoodGroup } from '@fibermax/api-contract';
import type { ImageSourcePropType } from 'react-native';

export type Food = {
  label: string;
  grams: number;
  group: FoodGroup;
  emoji: string;
};

export type LoggedMeal = {
  id: string;
  day: string;
  minute: number;
  foods: readonly Food[];
  photo?: ImageSourcePropType;
};

export type Plate = {
  label: string;
  source: ImageSourcePropType;
  foods: readonly Food[];
};

export type DayMenu = readonly { minute: number; foods: readonly Food[] }[];
