export const sceneFrame = { width: 390, height: 844, centre: 195 } as const;

export const sheetStops = {
  tuck: 694,
  ask: 720,
  tally: 720,
  swaps: 718,
  plan: 706,
  join: 642,
  pace: 470,
  day1: 644,
  day2: 600,
  day3: 556,
  day4: 512,
} as const;

export type SheetStop = keyof typeof sheetStops;

const dayStops = ['day1', 'day2', 'day3', 'day4'] as const;

export function dayStop(meal: number): SheetStop {
  return dayStops[Math.min(meal, dayStops.length - 1)] ?? 'day1';
}

export const sceneLayout = {
  typingRoom: 96,
  maxFeet: 11,
  bubbleLift: 0.1,
  bubbleHopShare: 0.9,
  bubbleJoyLift: 14,
  headerLift: -2,
  headerHeight: 44,
  earsRoom: 84,
  earsPeek: 76,
  earsBob: 5,
  plusX: 0.78,
  plusY: 0.34,
  plusLand: 34,
  headTop: 112,
  wordsTop: 132,
  wordsHeight: 360,
  wordsInset: 26,
  colonyTop: 116,
  colonyBottom: 500,
  chipColumnTop: 238,
  chipColumnGap: 46,
  chipColumnRoom: 44,
  mouthShare: 0.63,
  forkShare: 0.36,
  cardsTop: 148,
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
  nextQuestion: 700,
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
