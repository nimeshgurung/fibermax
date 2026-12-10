import { circle, ellipse } from './svg-path.utils';

export type FoodGlyph = {
  ink: readonly string[];
  inkLines?: readonly string[];
  cut?: readonly string[];
  cutLines?: readonly string[];
};

export const foodGlyphs = {
  bean: {
    ink: [ellipse([50, 52], 33, 21, -28)],
    cutLines: ['M40 46 Q50 40 60 44'],
  },
  blueberry: {
    ink: [circle(50, 54, 28)],
    cutLines: ['M41 36 L50 45 L59 36', 'M50 45 L50 33'],
  },
  leaf: {
    ink: ['M50 12 C78 26 84 58 56 84 L50 90 L44 84 C16 58 22 26 50 12Z'],
    cutLines: ['M50 26 L50 80', 'M50 46 L63 35', 'M50 62 L37 51'],
  },
  oat: {
    ink: [ellipse([50, 50], 16, 35, 24)],
    cutLines: ['M42 32 Q48 50 58 68'],
  },
  lentils: {
    ink: [ellipse([31, 38], 17, 14), ellipse([69, 40], 17, 14), ellipse([50, 68], 17, 14)],
  },
  peas: {
    ink: ['M12 58 C26 26 74 26 88 44 C74 70 28 76 12 58Z'],
    cut: [circle(34, 54, 8.5), circle(51, 50, 8.5), circle(68, 46, 8.5)],
  },
  carrot: {
    ink: [
      'M32 40 C40 32 60 32 68 40 L55 86 C53 92 47 92 45 86Z',
      ellipse([41, 22], 6, 14, -28),
      ellipse([59, 22], 6, 14, 28),
      ellipse([50, 18], 6, 14),
    ],
    cutLines: ['M41 52 L51 52', 'M48 66 L57 66'],
  },
  apple: {
    ink: [circle(40, 60, 24), circle(60, 60, 24), ellipse([64, 26], 11, 6, -30)],
    inkLines: ['M50 40 L52 22'],
  },
  broccoli: {
    ink: [
      circle(32, 42, 15),
      circle(50, 32, 17),
      circle(68, 42, 15),
      circle(50, 48, 17),
      'M42 58 L58 58 L56 88 L44 88Z',
    ],
  },
  mushroom: {
    ink: ['M14 54 C14 22 86 22 86 54Z', 'M38 54 L62 54 L64 84 C64 90 36 90 36 84Z'],
    cut: [circle(34, 44, 6), circle(56, 36, 7), circle(70, 48, 4.5)],
  },
  almond: {
    ink: ['M50 12 C70 30 76 56 68 74 C62 88 38 88 32 74 C24 56 30 30 50 12Z'],
    cutLines: ['M50 30 Q42 52 48 74'],
  },
  cherries: {
    ink: [circle(32, 68, 17), circle(68, 68, 17), ellipse([66, 20], 12, 6, -20)],
    inkLines: ['M32 52 Q38 30 54 16', 'M68 52 Q62 30 54 16'],
  },
  banana: {
    ink: ['M18 26 Q22 78 80 74 Q90 72 86 64 Q42 62 32 24 Q26 18 18 26Z'],
  },
  chickpea: {
    ink: [circle(46, 56, 28), circle(70, 32, 9)],
    cutLines: ['M32 56 Q44 66 58 58'],
  },
  corn: {
    ink: [ellipse([50, 50], 20, 36)],
    cutLines: ['M50 18 L50 82', 'M34 38 L66 38', 'M31 52 L69 52', 'M34 66 L66 66'],
  },
  avocado: {
    ink: ['M50 12 C64 12 70 32 74 48 C82 70 70 90 50 90 C30 90 18 70 26 48 C30 32 36 12 50 12Z'],
    cut: [circle(50, 64, 14)],
  },
  tomato: {
    ink: [circle(50, 58, 30)],
    cutLines: ['M36 36 L50 43 L64 36', 'M50 43 L50 30'],
  },
  pear: {
    ink: [circle(50, 66, 24), circle(50, 40, 15), 'M36 46 L64 46 L72 62 L28 62Z'],
    inkLines: ['M50 26 L55 14'],
  },
  grapes: {
    ink: [
      circle(30, 34, 11),
      circle(52, 34, 11),
      circle(74, 34, 11),
      circle(41, 54, 11),
      circle(63, 54, 11),
      circle(52, 74, 11),
    ],
    inkLines: ['M52 22 L56 10'],
  },
  onion: {
    ink: ['M50 12 C54 30 82 40 80 62 C78 80 64 88 50 88 C36 88 22 80 20 62 C18 40 46 30 50 12Z'],
    cutLines: ['M50 42 Q38 62 45 84', 'M50 42 Q62 62 55 84'],
  },
  walnut: {
    ink: [ellipse([50, 50], 32, 27)],
    cutLines: ['M50 25 L50 75', 'M28 46 Q36 54 43 44', 'M57 58 Q64 48 72 56'],
  },
  chilli: {
    ink: ['M30 28 C54 28 72 46 78 72 C80 84 72 90 68 82 C58 58 44 44 26 40Z'],
    inkLines: ['M30 34 L18 22'],
  },
  orange: {
    ink: [circle(50, 50, 33)],
    cutLines: ['M50 24 L50 76', 'M24 50 L76 50', 'M32 32 L68 68', 'M68 32 L32 68'],
  },
  seeds: {
    ink: [
      ellipse([34, 40], 9, 17, -20),
      ellipse([64, 38], 9, 17, 25),
      ellipse([50, 68], 9, 17, 80),
    ],
  },
  strawberry: {
    ink: [
      'M50 30 C70 26 84 40 76 60 C70 76 56 88 50 90 C44 88 30 76 24 60 C16 40 30 26 50 30Z',
      ellipse([39, 25], 11, 5, -20),
      ellipse([61, 25], 11, 5, 20),
    ],
    cut: [
      circle(40, 48, 3),
      circle(60, 48, 3),
      circle(50, 60, 3),
      circle(40, 70, 3),
      circle(60, 70, 3),
    ],
  },
  kiwi: {
    ink: [circle(50, 50, 33)],
    cut: [
      circle(50, 50, 9),
      circle(50, 29, 3),
      circle(71, 50, 3),
      circle(50, 71, 3),
      circle(29, 50, 3),
      circle(65, 35, 3),
      circle(35, 65, 3),
      circle(65, 65, 3),
      circle(35, 35, 3),
    ],
  },
  beetroot: {
    ink: [
      'M50 34 C70 34 78 52 72 68 C66 82 54 90 50 94 C46 90 34 82 28 68 C22 52 30 34 50 34Z',
      ellipse([40, 20], 6, 14, -25),
      ellipse([60, 20], 6, 14, 25),
    ],
  },
  pumpkin: {
    ink: [
      ellipse([32, 60], 17, 25),
      ellipse([68, 60], 17, 25),
      ellipse([50, 60], 19, 27),
      'M45 36 L47 20 L56 20 L55 36Z',
    ],
    cutLines: ['M41 42 Q36 60 41 80', 'M59 42 Q64 60 59 80'],
  },
  radish: {
    ink: [circle(50, 60, 25), ellipse([40, 24], 6, 14, -25), ellipse([60, 24], 6, 14, 25)],
    inkLines: ['M50 84 L50 95'],
  },
  potato: {
    ink: [ellipse([50, 52], 35, 26, -12)],
    cut: [circle(37, 44, 3.5), circle(60, 40, 3.5), circle(56, 63, 3.5)],
  },
} as const satisfies Record<string, FoodGlyph>;

export type FoodGlyphName = keyof typeof foodGlyphs;
