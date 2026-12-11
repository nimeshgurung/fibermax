import type { StoryDefinition } from '../../shared/story';
import { platesOf, SCENE_TAIL } from '../../shared/two-tables';
import { scenes } from './cuts.data';
import { GransSoupVideo } from './GransSoupVideo.component';
import { script } from './timeline.data';

export const gransSoup: StoryDefinition = {
  id: 'grans-soup',
  title: 'Gran’s Soup',
  durationInFrames: script.total,
  Video: GransSoupVideo,
  plates: platesOf(scenes, script.end + SCENE_TAIL),
  slides: [],
};
