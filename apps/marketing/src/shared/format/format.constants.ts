export const videoFormat = { width: 1080, height: 1920, fps: 30 } as const;

export type SlideFrame = {
  name: 'feed' | 'tall';
  width: number;
  height: number;
  top: number;
  contentBottom: number;
  maxSize: number;
  heroSize: number;
  maxBottom: number;
  headline: number;
  heroHeader: number;
};

export const slideFrames: Readonly<Record<SlideFrame['name'], SlideFrame>> = {
  feed: {
    name: 'feed',
    width: 1080,
    height: 1350,
    top: 96,
    contentBottom: 1000,
    maxSize: 330,
    heroSize: 600,
    maxBottom: 20,
    headline: 92,
    heroHeader: 520,
  },
  tall: {
    name: 'tall',
    width: 1080,
    height: 1920,
    top: 290,
    contentBottom: 1180,
    maxSize: 540,
    heroSize: 680,
    maxBottom: 290,
    headline: 108,
    heroHeader: 620,
  },
};

export const slideFrameFor = (height: number): SlideFrame =>
  height > slideFrames.feed.height ? slideFrames.tall : slideFrames.feed;

export const maxWordsPerFrame = 8;
