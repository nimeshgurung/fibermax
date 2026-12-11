import type { StoryDefinition } from '../../shared/story';
import { GransSoupVideo } from './GransSoupVideo.component';
import { script } from './timeline.data';

export const gransSoup: StoryDefinition = {
  id: 'grans-soup',
  title: 'Gran’s Soup',
  durationInFrames: script.total,
  Video: GransSoupVideo,
  slides: [],
};
