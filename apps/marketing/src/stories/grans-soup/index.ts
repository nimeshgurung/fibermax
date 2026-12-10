import type { StoryDefinition } from '../../shared/story';
import { GransSoupVideo } from './GransSoupVideo.component';
import { beats } from './timeline.data';

export const gransSoup: StoryDefinition = {
  id: 'grans-soup',
  title: "Gran's soup",
  durationInFrames: beats.total,
  Video: GransSoupVideo,
  slides: [],
};
