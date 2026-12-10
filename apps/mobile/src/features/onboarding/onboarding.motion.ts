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
  chipRowTop: 157 + 16 + 18 * 0.84,
  chipRowScale: 0.84,
  chipRowGap: 8,
  chipRowPitch: 36,
  rowWidth: 350,
  cardTopGap: 16,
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
  afterWords: 380,
  hitGap: 190,
  afterHits: 480,
} as const;

export const tallyBeats = {
  betweenChips: 110,
  afterChips: 420,
  peckish: 1600,
  settleJoy: 900,
} as const;

export const tweaksBeats = {
  gather: 700,
  betweenCards: 260,
  settleJoy: 900,
} as const;

export const finishBeats = {
  beforeFlight: 520,
  flightStagger: 140,
  beforeLater: 520,
  pillsAfter: 330,
  pillStagger: 110,
  locksAfter: 420,
  lockGap: 380,
  hold: 820,
} as const;

export const maxMoves = {
  greetKick: 1.2,
  greetJump: 460,
  toastKick: -1.6,
  listenKick: 0.8,
  wordHitKick: 0.9,
  chipLandKick: -1.1,
  peckishKick: -1.4,
  winsJump: 330,
  stepKick: 0.8,
  cardKick: -1.2,
  okJump: 340,
  keenKick: 1.4,
  calmKick: -1.2,
  keenJump: 360,
  steadyJump: 220,
  savedJump: 300,
  tabKick: -0.8,
} as const;
