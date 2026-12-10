import type { ImageSourcePropType } from 'react-native';
import type { FoodItem } from '../food-fibre';

type MealSticker = {
  source?: ImageSourcePropType;
  emoji?: string;
};

export type Meal = {
  id: string;
  time: string;
  items: readonly FoodItem[];
  emoji?: string;
  sticker?: MealSticker;
};
