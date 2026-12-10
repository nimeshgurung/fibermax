import { seconds } from '../../shared/film';

export const beats = {
  takeaways: [seconds(0.4), seconds(3.9)],
  diveIn: [seconds(4), seconds(5.5)],
  walk: [seconds(5.6), seconds(9.8)],
  halfEmpty: [seconds(5.8), seconds(9.9)],
  diveOut: [seconds(10), seconds(11)],
  market: seconds(11),
  weekOne: [seconds(11.3), seconds(14.9)],
  diveBack: [seconds(15), seconds(16)],
  settle: seconds(16.2),
  neighbours: [seconds(16.4), seconds(18.9)],
  montage: seconds(19),
  weeks: [seconds(19.6), seconds(20.4), seconds(21.2), seconds(22), seconds(22.8)],
  door: seconds(24),
  diveParty: [seconds(26), seconds(27)],
  party: seconds(27),
  everyPlant: [seconds(27.1), seconds(29)],
  end: seconds(29),
  total: seconds(32),
} as const;
