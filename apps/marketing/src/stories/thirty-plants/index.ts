import type { StoryDefinition } from '../../shared/story';
import { beats } from './stage.constants';
import {
  EmptyJarSlide,
  EndCardSlide,
  FullJarSlide,
  MondaySlide,
  OneMoreSlide,
  SlowDaySlide,
  WednesdaySlide,
} from './ThirtyPlantsSlides.component';
import { ThirtyPlantsVideo } from './ThirtyPlantsVideo.component';

export { drops, jarTilt, landedCount, landingHop, stickerPose, worldProgress } from './drops.utils';
export { stage } from './stage.constants';

export const thirtyPlants: StoryDefinition = {
  id: 'thirty-plants',
  title: 'Thirty plants in one jar',
  durationInFrames: beats.end,
  Video: ThirtyPlantsVideo,
  slides: [
    EmptyJarSlide,
    MondaySlide,
    WednesdaySlide,
    SlowDaySlide,
    OneMoreSlide,
    FullJarSlide,
    EndCardSlide,
  ],
};
