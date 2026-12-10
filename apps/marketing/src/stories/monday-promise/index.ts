import type { StoryDefinition } from '../../shared/story';
import { MondayPromiseVideo } from './MondayPromiseVideo.component';
import { beats } from './timeline.data';

export const mondayPromise: StoryDefinition = {
  id: 'monday-promise',
  title: 'The Monday promise',
  durationInFrames: beats.total,
  Video: MondayPromiseVideo,
  slides: [],
};
