import type { StoryDefinition } from '../../shared/story';
import { beats } from './errand.constants';
import { errandSlides } from './ErrandSlides.component';
import { FirstErrandVideo } from './FirstErrandVideo.component';

export const firstErrand: StoryDefinition = {
  id: 'first-errand',
  title: "Max's first errand",
  durationInFrames: beats.total,
  Video: FirstErrandVideo,
  slides: errandSlides,
};
