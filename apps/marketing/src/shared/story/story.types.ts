import type { ComponentType } from 'react';

export type StoryDefinition = {
  id: string;
  title: string;
  durationInFrames: number;
  Video: ComponentType;
  slides: readonly ComponentType[];
};

export type CarouselDefinition = {
  id: string;
  title: string;
  slides: readonly ComponentType[];
};
