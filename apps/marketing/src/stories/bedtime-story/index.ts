import type { StoryDefinition } from '../../shared/story';
import { BedtimeStoryVideo } from './BedtimeStoryVideo.component';
import { beats } from './timeline.data';

export const bedtimeStory: StoryDefinition = {
  id: 'bedtime-story',
  title: 'The bedtime story',
  durationInFrames: beats.total,
  Video: BedtimeStoryVideo,
  slides: [],
};
