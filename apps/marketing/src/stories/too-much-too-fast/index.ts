import type { StoryDefinition } from '../../shared/story';
import { platesOf, SCENE_TAIL } from '../../shared/two-tables';
import { scenes } from './cuts.data';
import { script } from './timeline.data';
import { TooMuchTooFastVideo } from './TooMuchTooFastVideo.component';

export const tooMuchTooFast: StoryDefinition = {
  id: 'too-much-too-fast',
  title: 'Too Much, Too Fast',
  durationInFrames: script.total,
  Video: TooMuchTooFastVideo,
  plates: platesOf(scenes, script.end + SCENE_TAIL),
  slides: [],
};
