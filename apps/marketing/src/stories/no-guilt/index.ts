import type { StoryDefinition } from '../../shared/story';
import { noGuiltSlides } from './NoGuiltSlides.component';
import { NoGuiltVideo } from './NoGuiltVideo.component';
import { videoLength } from './timeline.constants';

export const noGuilt: StoryDefinition = {
  id: 'no-guilt',
  title: 'No guilt: any amount counts',
  durationInFrames: videoLength,
  Video: NoGuiltVideo,
  slides: noGuiltSlides,
};
