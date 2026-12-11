import type { StoryDefinition } from '../../shared/story';
import { platesOf, SCENE_TAIL } from '../../shared/two-tables';
import { scenes } from './cuts.data';
import { ThreePmVideo } from './ThreePmVideo.component';
import { beats } from './timeline.data';

export const threePm: StoryDefinition = {
  id: 'three-pm',
  title: 'The 3 PM Slump',
  durationInFrames: beats.total,
  Video: ThreePmVideo,
  plates: platesOf(scenes, beats.end + SCENE_TAIL),
  slides: [],
};
