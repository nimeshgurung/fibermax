import { buildCarousel } from '../../shared/carousel';
import type { CarouselDefinition } from '../../shared/story';
import { saladMythSpec } from './slides.data';

export const saladMyth: CarouselDefinition = {
  id: saladMythSpec.id,
  title: saladMythSpec.title,
  slides: buildCarousel(saladMythSpec),
};
