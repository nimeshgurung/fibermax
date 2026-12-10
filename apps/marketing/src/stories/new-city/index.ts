import type { StoryDefinition } from '../../shared/story';
import { NewCityVideo } from './NewCityVideo.component';
import { beats } from './timeline.data';

export const newCity: StoryDefinition = {
  id: 'new-city',
  title: 'New city',
  durationInFrames: beats.total,
  Video: NewCityVideo,
  slides: [],
};
