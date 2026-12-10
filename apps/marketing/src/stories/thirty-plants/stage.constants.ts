import type { PaletteName } from '@fibermax/design-system/tokens';

export const storyPalette: PaletteName = 'thirtyPlants';

export const totalPlants = 30;

export const stage = {
  width: 1080,
  height: 1920,
  ground: 1760,
  jarX: 620,
  jarHalfWidth: 300,
  neckHalfWidth: 232,
  bodyTop: 1004,
  neckTop: 952,
  rimTop: 914,
  rimHeight: 40,
  cornerRadius: 112,
  maxX: 196,
  maxSize: 640,
  hugX: 620,
  hugSize: 1000,
  hugLift: 560,
  stickerRadius: 64,
  slotStep: 104,
  rowStep: 108,
  firstRowY: 1666,
  dropFrom: 330,
  slowFrom: 590,
  hoverY: 760,
} as const;

export const beats = {
  maxIn: 6,
  finalHover: 503,
  finalLand: 558,
  hug: 574,
  endCard: 652,
  end: 734,
} as const;
