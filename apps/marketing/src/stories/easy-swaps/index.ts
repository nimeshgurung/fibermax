import { buildCarousel } from '../../shared/carousel';
import type { CarouselDefinition } from '../../shared/story';
import { easySwapsSpec } from './slides.data';

export const easySwaps: CarouselDefinition = {
  id: easySwapsSpec.id,
  title: easySwapsSpec.title,
  slides: buildCarousel(easySwapsSpec),
};
