import type { StoryDefinition } from '../../shared/story';
import { platesOf, SCENE_TAIL } from '../../shared/two-tables';
import { scenes } from './cuts.data';
import { HalfAToastVideo } from './HalfAToastVideo.component';
import { script } from './timeline.data';

export const halfAToast: StoryDefinition = {
  id: 'half-a-toast',
  title: 'Half a Toast',
  durationInFrames: script.total,
  Video: HalfAToastVideo,
  plates: platesOf(scenes, script.end + SCENE_TAIL),
  slides: [],
};
