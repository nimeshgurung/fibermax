import { buildCarousel } from '../../shared/carousel';
import type { CarouselDefinition } from '../../shared/story';
import { startSlowSpec } from './slides.data';

export const startSlow: CarouselDefinition = {
  id: startSlowSpec.id,
  title: startSlowSpec.title,
  slides: buildCarousel(startSlowSpec),
};
