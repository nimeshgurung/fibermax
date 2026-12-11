import type { ComponentType } from 'react';
import type { ScenePlate } from '../two-tables';

export type StoryDefinition = {
  id: string;
  title: string;
  durationInFrames: number;
  Video: ComponentType;
  slides: readonly ComponentType[];
  plates?: readonly ScenePlate[];
};

export type CarouselDefinition = {
  id: string;
  title: string;
  slides: readonly ComponentType[];
};
