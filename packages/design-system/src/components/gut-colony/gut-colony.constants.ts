export const colonyMeasure = {
  slotCount: 76,
  microbesPerGram: 2.3,
  baseMicrobes: 5,
  slotSeed: 41,
  slotSpacing: 34,
  slotSpacingShrink: 0.94,
  slotRetryEvery: 60,
  slotMaxTries: 900,
  slotFieldWidth: 346,
  slotFieldHeight: 270,
  sideMargin: 22,
  seedTop: 70,
  seedBottom: 232,
  archRadius: 218,
  archFeet: 44,
  archHeadroom: 60,
  archInset: 20,
  glowHeight: 560,
  fullSizeSpan: 135,
  smallestScale: 0.62,
} as const;

export const colonyMotion = {
  pull: 5,
  drag: 3.1,
  driftSpeed: 0.12,
  driftX: 14,
  driftY: 12,
  spinSpeed: 0.1,
  spin: 1.3,
  wiggleSpeed: 3,
  popSeconds: 0.5,
  leaveSeconds: 0.45,
  leaveStagger: 0.5,
  popSpin: 3,
  maxStep: 0.05,
  liveFloor: 0.3,
  liveRange: 0.7,
  moodRate: 2.2,
  dimRate: 7,
  zoneRate: 5,
  hiddenAlpha: 0.8,
  nearDepth: 0.95,
} as const;

export const colonyFountain = {
  spreadX: 14,
  riseAbove: -4,
  dropBelow: 8,
  sideSpeed: 190,
  slowestRise: -340,
  fastestRise: -620,
  stagger: 0.045,
  delay: 0.05,
} as const;

export const colonyGlows = [
  { x: 105, depth: 0.35, radius: 180, hueShift: -6 },
  { x: 300, depth: 0.75, radius: 160, hueShift: 24 },
] as const;

export const microbeLook = {
  outlineGrowth: 4.2,
  highlightAlpha: 0.4,
  moodEasing: 0.62,
} as const;
