import { catalogue } from './catalogue.data';
import type { SlideShape, Story } from './catalogue.types';

export const mediaRoot = '/media';

export const videoFile = (story: Story) => `${story.id}/video.mp4`;
export const posterFile = (story: Story) => `${story.id}/poster.webp`;
export const slideShapes: Readonly<Record<SlideShape, { width: number; height: number }>> = {
  tall: { width: 1080, height: 1920 },
  slide: { width: 1440, height: 1800 },
};

export const slideFile = (story: Story, index: number, shape: SlideShape) =>
  `${story.id}/${shape}-${index + 1}.webp`;

export const mediaUrl = (file: string) => `${mediaRoot}/${file}`;

export const mediaFiles: readonly string[] = catalogue.flatMap((story) => [
  ...(story.video === undefined ? [] : [videoFile(story), posterFile(story)]),
  ...story.slides.flatMap((_, index) => [
    slideFile(story, index, 'slide'),
    slideFile(story, index, 'tall'),
  ]),
]);
