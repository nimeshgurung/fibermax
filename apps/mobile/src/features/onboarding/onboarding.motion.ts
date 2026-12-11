export const sceneFrame = { width: 390, height: 844, centre: 195 } as const;

export const sheetStops = {
  tuck: 694,
  ask: 640,
  tally: 660,
  pace: 470,
} as const;

export type SheetStop = keyof typeof sheetStops;

export const sceneLayout = {
  typingRoom: 200,
  maxFeet: 11,
  bubbleLift: 0.1,
  bubbleHopShare: 0.9,
  bubbleJoyLift: 14,
  headTop: 76,
  wordsTop: 132,
  wordsHeight: 360,
  wordsInset: 26,
  colonyTop: 60,
  colonyBottom: 500,
  chipColumnTop: 198,
  chipColumnGap: 46,
  mouthShare: 0.63,
  forkShare: 0.36,
  cardsTop: 140,
  cardSeedWidth: 96,
  cardGap: 12,
  miniTop: 157 + 16 + 22,
  miniPitch: 52,
} as const;

export const chipRestTilt = [-3, 2.5, -1.5, 3] as const;

export const introBeats = {
  enter: 240,
  onToast: 2300,
  ask: 2100,
} as const;

export const askBeats = {
  listenSettle: 420,
  afterWords: 260,
  hitGap: 110,
  afterHits: 300,
} as const;

export const tallyBeats = {
  betweenChips: 90,
  afterChips: 260,
  betweenBites: 280,
  afterMeal: 320,
  verdict: 2200,
} as const;

export const tweaksBeats = {
  gather: 700,
  betweenCards: 260,
} as const;

export const maxMoves = {
  greetKick: 1.2,
  greetJump: 460,
  toastKick: -1.6,
  listenKick: 0.8,
  wordHitKick: 0.9,
  chipLandKick: -1.1,
  swallowKick: -2.4,
  chewKick: -2,
  settleKick: -1.6,
  biteKick: -1.1,
  peckishKick: -1.4,
  stepKick: 0.8,
  cardKick: -1.2,
  okJump: 340,
} as const;
