import { seconds } from '../../shared/film';

export const beats = {
  diveIn: [seconds(3), seconds(5)],
  crumbs: seconds(6.3),
  quiet: [seconds(6.6), seconds(8.8)],
  diveOut: [seconds(9), seconds(10)],
  add: seconds(10.6),
  diveBack: [seconds(12), seconds(13)],
  feast: seconds(13.2),
  join: seconds(14.6),
  trillions: [seconds(14.4), seconds(18)],
  surface: [seconds(18), seconds(19)],
  tableForOne: [seconds(19.2), seconds(22)],
  end: seconds(22),
  total: seconds(26),
} as const;
