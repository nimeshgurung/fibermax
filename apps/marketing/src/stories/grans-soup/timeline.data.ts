import { seconds } from '../../shared/film';

export const beats = {
  found: [seconds(0.3), seconds(3)],
  kitchen: seconds(3),
  directing: [seconds(3.4), seconds(7.8)],
  onion: [seconds(4.6), seconds(6.2)],
  pour: [seconds(6), seconds(7.4)],
  taste: seconds(7.4),
  diveIn: [seconds(8), seconds(10)],
  quiet: [seconds(10), seconds(12.9)],
  feast: seconds(13),
  doors: [seconds(13.6), seconds(14.6)],
  arrive: seconds(14.2),
  friends: [seconds(15.2), seconds(19.9)],
  diveOut: [seconds(20), seconds(21)],
  snap: seconds(21.2),
  reply: seconds(22),
  hearts: seconds(22.8),
  more: [seconds(21.8), seconds(25)],
  end: seconds(25),
  total: seconds(30),
} as const;
