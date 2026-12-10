import type { StoryDefinition } from '../../shared/story';
import {
  EndSlide,
  FlightSlide,
  GlowSlide,
  HungrySlide,
  SnapSlide,
  StickerSlide,
} from './SnapItSlides.component';
import { SnapItVideo } from './SnapItVideo.component';
import { beats } from './timeline.data';

export const snapIt: StoryDefinition = {
  id: 'snap-it',
  title: 'Snap it: a plate becomes a sticker for Max',
  durationInFrames: beats.total,
  Video: SnapItVideo,
  slides: [HungrySlide, SnapSlide, StickerSlide, FlightSlide, GlowSlide, EndSlide],
};
