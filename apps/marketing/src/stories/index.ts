import type { CarouselDefinition, StoryDefinition } from '../shared/story';
import { brandSting } from './brand-sting';
import { firstErrand } from './first-errand';
import { greyToColour } from './grey-to-colour';
import { thirtyPlants } from './thirty-plants';
import { snapIt } from './snap-it';
import { noGuilt } from './no-guilt';
import { easySwaps } from './easy-swaps';
import { fibreGap } from './fibre-gap';
import { plantVariety } from './plant-variety';
import { saladMyth } from './salad-myth';
import { startSlow } from './start-slow';

export const stories: readonly StoryDefinition[] = [
  brandSting,
  firstErrand,
  greyToColour,
  thirtyPlants,
  snapIt,
  noGuilt,
];

export const carousels: readonly CarouselDefinition[] = [
  fibreGap,
  saladMyth,
  startSlow,
  plantVariety,
  easySwaps,
];
