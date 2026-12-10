import { buildCarousel } from '../../shared/carousel';
import type { CarouselDefinition } from '../../shared/story';
import { plantVarietySpec } from './slides.data';

export const plantVariety: CarouselDefinition = {
  id: plantVarietySpec.id,
  title: plantVarietySpec.title,
  slides: buildCarousel(plantVarietySpec),
};
