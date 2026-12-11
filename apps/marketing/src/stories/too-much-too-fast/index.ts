import type { StoryDefinition } from '../../shared/story';
import { script } from './timeline.data';
import { TooMuchTooFastVideo } from './TooMuchTooFastVideo.component';

export const tooMuchTooFast: StoryDefinition = {
  id: 'too-much-too-fast',
  title: 'Too Much, Too Fast',
  durationInFrames: script.total,
  Video: TooMuchTooFastVideo,
  slides: [],
};
