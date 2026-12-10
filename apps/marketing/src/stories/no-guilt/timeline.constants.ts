export const beat = {
  plateLands: 6,
  foodsPop: 32,
  mondayMarked: 70,
  busyStarts: 120,
  bookRises: 158,
  nightFalls: 262,
  tentNap: 300,
  morning: 392,
  firstBerry: 430,
  bookFlies: 474,
  gulp: 486,
  feast: 502,
  endCard: 572,
} as const;

export const quietSpeedRamp = {
  video: [0, 150, 330, 630],
  story: [0, 150, 390, 690],
};

export const videoLength = 630;

export const captions = {
  busy: 'Some days get busy.',
  noScore: "Max doesn't keep score.",
  feast: 'A handful? A feast!',
  moral: 'Any amount counts.',
} as const;
