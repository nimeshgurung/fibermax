import type { CarouselDefinition, StoryDefinition } from '../shared/story';
import { gransSoup } from './grans-soup';
import { mondayPromise } from './monday-promise';
import { easySwaps } from './easy-swaps';
import { fibreGap } from './fibre-gap';
import { plantVariety } from './plant-variety';
import { saladMyth } from './salad-myth';
import { startSlow } from './start-slow';
import { threePm } from './three-pm';
import { halfAToast } from './half-a-toast';
import { tooMuchTooFast } from './too-much-too-fast';

export const stories: readonly StoryDefinition[] = [
  threePm,
  halfAToast,
  tooMuchTooFast,
  gransSoup,
  mondayPromise,
];

export const carousels: readonly CarouselDefinition[] = [
  fibreGap,
  saladMyth,
  startSlow,
  plantVariety,
  easySwaps,
];
