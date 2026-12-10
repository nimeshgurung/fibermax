import { catalogue } from './catalogue.data';
import type { Story } from './catalogue.types';

export const mediaRoot = '/media';

export const videoFile = (story: Story) => `${story.id}/video.mp4`;
export const posterFile = (story: Story) => `${story.id}/poster.webp`;
export const slideFile = (story: Story, index: number) => `${story.id}/slide-${index + 1}.webp`;

export const mediaUrl = (file: string) => `${mediaRoot}/${file}`;

export const mediaFiles: readonly string[] = catalogue.flatMap((story) => [
  ...(story.video === undefined ? [] : [videoFile(story), posterFile(story)]),
  ...story.slides.map((_, index) => slideFile(story, index)),
]);
