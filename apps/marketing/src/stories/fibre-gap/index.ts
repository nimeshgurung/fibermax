import { buildCarousel } from '../../shared/carousel';
import type { CarouselDefinition } from '../../shared/story';
import { fibreGapSpec } from './slides.data';

export const fibreGap: CarouselDefinition = {
  id: fibreGapSpec.id,
  title: fibreGapSpec.title,
  slides: buildCarousel(fibreGapSpec),
};
