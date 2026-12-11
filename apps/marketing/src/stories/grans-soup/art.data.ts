import { hsl } from '@fibermax/design-system/tokens';
import { filmArt } from '../../shared/two-tables';

export const FILM = 'grans-soup';

const art = filmArt(FILM);

const walls = {
  flat: hsl(258, 51, 62),
  cook: hsl(267, 57, 65),
  table: hsl(270, 58, 66),
};

export const sets = {
  flat: { back: art.layer('flat-bg'), wall: walls.flat },
  cook: { back: art.layer('cook-bg'), wall: walls.cook },
  table: { back: art.layer('table-bg'), wall: walls.table },
};

export const fronts = {
  cook: art.layer('cook-fg'),
  cookTaste: art.layer('cook-fg-b'),
  table: art.layer('table-fg'),
};

const ON_THE_RUG = [0.498, 0.96] as const;
const AT_THE_HOB = [0.391, 1] as const;
const AT_THE_TABLE = [0.346, 1] as const;

export const ade = {
  noodles: art.layer('flat-ade-noodles', ON_THE_RUG),
  slurp: art.layer('flat-ade-slurp', ON_THE_RUG),
  stir: art.layer('cook-ade-stir', AT_THE_HOB),
  taste: art.layer('cook-ade-taste', AT_THE_HOB),
  smile: art.layer('table-ade-smile', AT_THE_TABLE),
  savour: art.layer('table-ade-savour', AT_THE_TABLE),
};

export const gran = {
  lentils: art.layer('cook-gran-lentils'),
  laugh: art.layer('cook-gran-laugh'),
  smile: art.layer('table-gran-smile'),
  wave: art.layer('table-gran-wave'),
};

const POUR_SIZE = [388, 1048] as const;

export const props = {
  pour: { ...art.sprite('soup-pour', POUR_SIZE), ay: 0.99 },
  oats: art.sprite('dish-oats', [344, 254]),
  beans: art.sprite('dish-beans', [318, 242]),
  greens: art.sprite('dish-greens', [318, 254]),
};

export const POUR_STREAM_END = 0.8;
