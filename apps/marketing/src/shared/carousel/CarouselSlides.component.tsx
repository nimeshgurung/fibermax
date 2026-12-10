import type { ComponentType } from 'react';
import type { CarouselSpec } from './carousel.types';
import { EndSlide } from './EndSlide.component';
import { FactSlide } from './FactSlide.component';

export function buildCarousel(spec: CarouselSpec): readonly ComponentType[] {
  const total = spec.slides.length;
  const facts = spec.slides.map((slide, index) => {
    function CarouselFactSlide() {
      return (
        <FactSlide
          spec={slide}
          index={index}
          total={total}
          palette={spec.palette}
          seed={`${spec.id}-${index}`}
        />
      );
    }
    return CarouselFactSlide;
  });
  function CarouselEndSlide() {
    return <EndSlide palette={spec.palette} seed={`${spec.id}-end`} />;
  }
  return [...facts, CarouselEndSlide];
}
