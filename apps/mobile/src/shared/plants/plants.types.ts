import type { FoodColourName } from '@fibermax/design-system';

export type PlantGroup =
  'grains' | 'fruit' | 'nuts' | 'veg' | 'pulses' | 'herbs' | 'mushrooms' | 'seaweed';

export type FibreType =
  'starch' | 'inulin' | 'beansugar' | 'betaglucan' | 'pectin' | 'gel' | 'bran' | 'tough';

export type CataloguePlant = {
  id: number;
  name: string;
  group: PlantGroup;
  colour: FoodColourName;
  fibres: readonly FibreType[];
  seasons: readonly string[];
  kind: number;
};

export type EatenPlant = {
  name: string;
  kind: number;
  colour: FoodColourName | null;
  plant: CataloguePlant | null;
};
