type WeekDay = {
  name: string;
  start: number;
  drops: readonly number[];
  fall: number;
  slow: boolean;
};

export const week: readonly WeekDay[] = [
  { name: 'Mon', start: 70, drops: [86, 101, 116], fall: 18, slow: false },
  { name: 'Tue', start: 150, drops: [156, 166, 176, 186], fall: 16, slow: false },
  {
    name: 'Wed',
    start: 208,
    drops: [212, 218, 224, 230, 236, 242, 248, 254],
    fall: 14,
    slow: false,
  },
  { name: 'Thu', start: 285, drops: [312], fall: 46, slow: true },
  { name: 'Fri', start: 378, drops: [382, 390, 398, 406, 414], fall: 15, slow: false },
  { name: 'Sat', start: 430, drops: [434, 441, 448, 455, 462, 469], fall: 14, slow: false },
  { name: 'Sun', start: 482, drops: [486, 495, 540], fall: 18, slow: false },
];
