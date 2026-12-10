export type FoodFamily = number | null;

export type FoodItem = {
  name: string;
  grams: number;
  family: FoodFamily;
};

export type FibreEntry = Pick<FoodItem, 'grams' | 'family'>;
