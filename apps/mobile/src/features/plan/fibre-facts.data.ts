export type FibreFact = {
  fibre: string;
  feeds: string;
  early: boolean;
};

const PLANT_FIBRE = 'bacteria that break down plant fibre, like _Bacteroides_';
const STARCH = 'starch-eating bacteria like _Ruminococcus_';
const PULSE = `Feeds ${STARCH}. _Bifidobacterium_ eats the bean sugars.`;
const BEAN_SUGARS = 'Resistant starch, plus the bean sugars that can make you windy.';

const fact = (fibre: string, feeds: string, early = false): FibreFact => ({ fibre, feeds, early });

export const fibreFacts: Readonly<Record<number, FibreFact>> = {
  0: fact(
    'Mostly beta-glucan, the fibre that makes porridge thick, plus some resistant starch.',
    `Feeds ${PLANT_FIBRE}, and ${STARCH}.`,
  ),
  1: fact(
    'Mostly tough fibre from the seeds, plus some pectin.',
    `The pectin feeds ${PLANT_FIBRE}. The seeds mostly pass through.`,
  ),
  2: fact(
    'A gel-forming fibre in the seed coat, plus tough husk fibre.',
    `The gel feeds ${PLANT_FIBRE}.`,
    true,
  ),
  3: fact('Pectin and cell-wall fibre, with a lot of it in the skin.', `Feeds ${PLANT_FIBRE}.`),
  4: fact(
    'Tough cell-wall fibre from the nut and its brown skin.',
    'Feeds a mix of gut bacteria. One trial found people made more butyrate when they ate almonds daily.',
    true,
  ),
  5: fact(BEAN_SUGARS, PULSE),
  6: fact('Mostly pectin and soft cell-wall fibre.', `Feeds ${PLANT_FIBRE}.`),
  7: fact(BEAN_SUGARS, PULSE),
  8: fact(
    'A little fibre from soft leaf cell walls.',
    `Feeds ${PLANT_FIBRE}. Not much, but it adds to the mix.`,
  ),
  9: fact(
    'Tough bran fibre, plus resistant starch once it’s cooked and cooled.',
    `The starch feeds ${STARCH}. The bran is only partly broken down.`,
  ),
  10: fact(BEAN_SUGARS, PULSE),
  11: fact(
    'Mostly tough cell-wall fibre, with some softer fibre.',
    'Feeds a mix of gut bacteria. One trial found more _Faecalibacterium_, a butyrate maker, in people eating avocado daily.',
    true,
  ),
  12: fact(
    'Mostly tough skin fibre that largely passes through, plus some starch.',
    `Starch that escapes digestion feeds ${STARCH}.`,
    true,
  ),
  13: fact('Soft cell-wall fibre, including pectin.', `Feeds ${PLANT_FIBRE}.`),
  14: fact('Resistant starch, plus a little of the same sugars as beans.', PULSE),
  15: fact(
    'Resistant starch when a bit green. Riper ones have more sugar and less starch.',
    `Feeds ${STARCH}, and some _Bifidobacterium_.`,
  ),
  16: fact(
    'Tough cell-wall fibre from the nut and its papery skin.',
    'Feeds a mix of gut bacteria. One trial found more _Roseburia_, a butyrate maker, in people eating walnuts daily.',
    true,
  ),
  17: fact('Mostly pectin and skin fibre.', `Feeds ${PLANT_FIBRE}.`),
  18: fact(
    'A gel-forming fibre, the bit that turns gloopy in liquid, plus tough seed fibre.',
    `The gel feeds ${PLANT_FIBRE}.`,
    true,
  ),
  19: fact('Pectin and soft cell-wall fibre. Eating the skin adds more.', `Feeds ${PLANT_FIBRE}.`),
  20: fact('Cell-wall fibre, both soft and tough, including pectin.', `Feeds ${PLANT_FIBRE}.`),
  21: fact('Skin and seed fibre, plus some pectin.', `The pectin feeds ${PLANT_FIBRE}.`),
  22: fact(
    'Pectin and other soft fibre, plus sorbitol, a natural sweetener that draws water into the gut.',
    `The pectin feeds ${PLANT_FIBRE}.`,
  ),
  23: fact(
    'Cereal fibre from the grain, plus fructans, the same kind of fibre as in onions.',
    `The fructans feed _Bifidobacterium_. The cereal fibre feeds ${PLANT_FIBRE}.`,
  ),
  24: fact(
    'Seed and skin fibre, plus some pectin. Freezing keeps the fibre.',
    `The pectin feeds ${PLANT_FIBRE}.`,
  ),
};

export const butyrateNote =
  'Other bacteria, like _Faecalibacterium_, turn the leftovers into butyrate, the main fuel for your gut lining. Everyone responds a bit differently.';
