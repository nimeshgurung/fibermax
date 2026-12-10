import type { ComponentType } from 'react';

export type StoryDefinition = {
  id: string;
  title: string;
  durationInFrames: number;
  Video: ComponentType;
  slides: readonly ComponentType[];
};
