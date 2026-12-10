import type { CarouselDefinition, StoryDefinition } from '../shared/story';
import { neverAlone } from './never-alone';
import { gransSoup } from './grans-soup';
import { mondayPromise } from './monday-promise';
import { newCity } from './new-city';
import { bedtimeStory } from './bedtime-story';
import { easySwaps } from './easy-swaps';
import { fibreGap } from './fibre-gap';
import { plantVariety } from './plant-variety';
import { saladMyth } from './salad-myth';
import { startSlow } from './start-slow';

export const stories: readonly StoryDefinition[] = [
  neverAlone,
  gransSoup,
  mondayPromise,
  newCity,
  bedtimeStory,
];

export const carousels: readonly CarouselDefinition[] = [
  fibreGap,
  saladMyth,
  startSlow,
  plantVariety,
  easySwaps,
];
