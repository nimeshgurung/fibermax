import type { StoryDefinition } from '../../shared/story';
import { MondayPromiseVideo } from './MondayPromiseVideo.component';
import { script } from './timeline.data';

export const mondayPromise: StoryDefinition = {
  id: 'monday-promise',
  title: 'The Monday Promise',
  durationInFrames: script.total,
  Video: MondayPromiseVideo,
  slides: [],
};
