import { filmArt, wallColors } from '../../shared/two-tables';

export const FILM = 'too-much-too-fast';

const art = filmArt(FILM);

export const sets = {
  sofa: { back: art.layer('sofa-bg'), wall: wallColors.lilac },
  closeup: { back: art.layer('closeup-bg'), wall: wallColors.lilac },
  counter: { back: art.layer('counter-bg'), wall: wallColors.lilac },
  chilli: { back: art.layer('chilli-bg'), wall: wallColors.blush },
};

export const fronts = {
  sofa: art.layer('sofa-fg'),
  counter: art.layer('counter-fg'),
  chilli: art.layer('chilli-fg'),
  chilliTaste: art.layer('chilli-fg-b'),
};

const ON_THE_SOFA = [0.638, 0.972] as const;
const ON_THE_STOOL = [0.54, 0.993] as const;
const AT_THE_HOB = [0.5, 0.94] as const;

export const jordan = {
  wince: art.layer('sofa-jordan-wince', ON_THE_SOFA),
  peek: art.layer('sofa-jordan-peek', ON_THE_SOFA),
  phone: art.layer('sofa-jordan-phone', ON_THE_SOFA),
  shrug: art.layer('counter-jordan-shrug', ON_THE_STOOL),
  bite: art.layer('counter-jordan-bite', ON_THE_STOOL),
};

export const friends = {
  stir: art.layer('chilli-trio-stir', AT_THE_HOB),
  taste: art.layer('chilli-trio-taste', AT_THE_HOB),
};

export const props = {
  avalanche: art.sprite('bean-avalanche', [1005, 812]),
  heap: art.sprite('bean-heap', [391, 248]),
  chickpeas: art.sprite('bowl-chickpeas', [581, 394]),
  pear: art.sprite('pear', [325, 472]),
  oats: art.sprite('bowl-oats', [501, 394]),
  dishOats: art.sprite('dish-oats', [344, 254]),
  dishBeans: art.sprite('dish-beans', [318, 242]),
  dishGreens: art.sprite('dish-greens', [318, 254]),
  dishSoup: art.sprite('dish-soup', [372, 258]),
  fainted: art.sprite('noodle-fainted', [484, 221], 0.64),
};

export const phone = { src: art.sprite('phone-hand', [919, 1513]).src, w: 919, h: 1513 };

export const phoneScreen = { left: 241, top: 32, width: 545, height: 1050, corner: 44 };
