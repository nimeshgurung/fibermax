import type { StoryDefinition } from '../../shared/story';
import { NeverAloneVideo } from './NeverAloneVideo.component';
import { beats } from './timeline.data';

export const neverAlone: StoryDefinition = {
  id: 'never-alone',
  title: 'You never eat alone',
  durationInFrames: beats.total,
  Video: NeverAloneVideo,
  slides: [],
};
