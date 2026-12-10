import type { StoryDefinition } from '../../shared/story';
import { greyToColourSlides } from './GreyToColourSlides.component';
import { GreyToColourVideo } from './GreyToColourVideo.component';
import { beats } from './timeline.constants';

export const greyToColour: StoryDefinition = {
  id: 'grey-to-colour',
  title: 'Grey to colour: one day with Max',
  durationInFrames: beats.total,
  Video: GreyToColourVideo,
  slides: greyToColourSlides,
};
