import type { StoryDefinition } from '../../shared/story';
import { HalfAToastVideo } from './HalfAToastVideo.component';
import { script } from './timeline.data';

export const halfAToast: StoryDefinition = {
  id: 'half-a-toast',
  title: 'Half a Toast',
  durationInFrames: script.total,
  Video: HalfAToastVideo,
  slides: [],
};
