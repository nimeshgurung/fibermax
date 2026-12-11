import { hsl } from '@fibermax/design-system/tokens';
import { filmArt } from '../../shared/two-tables';

export const FILM = 'monday-promise';

const art = filmArt(FILM);

const walls = {
  night: hsl(257, 44, 36),
  morning: hsl(277, 50, 69),
};

export const sets = {
  monday: { back: art.layer('monday-bg'), wall: walls.morning },
  night: { back: art.layer('night-bg'), wall: walls.night },
  berries: { back: art.layer('berries-bg'), wall: walls.morning },
  thursday: { back: art.layer('thursday-bg'), wall: walls.morning },
};

export const fronts = {
  night: art.layer('night-fg'),
  berries: art.layer('berries-fg'),
  thursday: art.layer('thursday-fg'),
};

const BY_THE_FRIDGE = [0.528, 0.917] as const;
const IN_THE_DARK = [0.531, 0.913] as const;
const AT_THE_TABLE = [0.51, 0.955] as const;

export const chris = {
  present: art.layer('monday-chris-present', BY_THE_FRIDGE),
  nod: art.layer('monday-chris-nod', BY_THE_FRIDGE),
  bite: art.layer('night-chris-bite', IN_THE_DARK),
  glance: art.layer('night-chris-glance', IN_THE_DARK),
  pick: art.layer('berries-chris-pick', AT_THE_TABLE),
  drop: art.layer('berries-chris-drop', AT_THE_TABLE),
  spoon: art.layer('thursday-chris-spoon', AT_THE_TABLE),
  hum: art.layer('thursday-chris-hum', AT_THE_TABLE),
};

export const props = {
  raspberry: art.sprite('raspberry', [256, 255]),
  blueberry: art.sprite('blueberry', [238, 227]),
  pear: art.sprite('pear', [294, 379]),
  yoghurt: art.sprite('yoghurt', [368, 299]),
  beansOnToast: art.sprite('beans-on-toast', [483, 312]),
  toast: art.sprite('toast-plate', [360, 225]),
};
