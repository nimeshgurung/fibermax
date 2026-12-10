import type { StoryDefinition } from '../../shared/story';
import { BrandStingSlide } from './BrandStingSlide.component';
import { BrandStingVideo } from './BrandStingVideo.component';

export const brandSting: StoryDefinition = {
  id: 'brand-sting',
  title: 'FiberMax brand sting',
  durationInFrames: 90,
  Video: BrandStingVideo,
  slides: [BrandStingSlide],
};
