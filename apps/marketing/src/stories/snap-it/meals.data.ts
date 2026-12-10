export type BlobShape = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotate: number;
};

export type Meal = {
  src: string;
  grams: number;
  plate: { cx: number; cy: number; r: number };
  blobs: readonly BlobShape[];
};

export const photoUnits = 1024;

export const lentilPlate: Meal = {
  src: 'meals/lentils-rice-spinach.png',
  grams: 12,
  plate: { cx: 511, cy: 511, r: 434 },
  blobs: [
    { cx: 348, cy: 518, rx: 186, ry: 242, rotate: -8 },
    { cx: 642, cy: 372, rx: 184, ry: 174, rotate: 0 },
    { cx: 660, cy: 688, rx: 174, ry: 160, rotate: 0 },
    { cx: 520, cy: 540, rx: 70, ry: 90, rotate: 0 },
  ],
};

export const beanPlate: Meal = {
  src: 'meals/beans-avocado-sweetcorn.png',
  grams: 18,
  plate: { cx: 511, cy: 510, r: 446 },
  blobs: [
    { cx: 360, cy: 515, rx: 202, ry: 284, rotate: -5 },
    { cx: 680, cy: 357, rx: 196, ry: 176, rotate: 22 },
    { cx: 650, cy: 690, rx: 182, ry: 176, rotate: 0 },
    { cx: 540, cy: 520, rx: 80, ry: 90, rotate: 0 },
  ],
};
