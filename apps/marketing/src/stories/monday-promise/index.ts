import type { StoryDefinition } from '../../shared/story';
import { platesOf, SCENE_TAIL } from '../../shared/two-tables';
import { scenes } from './cuts.data';
import { MondayPromiseVideo } from './MondayPromiseVideo.component';
import { script } from './timeline.data';

export const mondayPromise: StoryDefinition = {
  id: 'monday-promise',
  title: 'The Monday Promise',
  durationInFrames: script.total,
  Video: MondayPromiseVideo,
  plates: platesOf(scenes, script.end + SCENE_TAIL),
  slides: [],
};
