export const beats = {
  bite: 40,
  tummy: 84,
  dive: [104, 134],
  crumbs: 164,
  glance: 212,
  tote: 268,
  tip: 312,
  feast: 364,
  glow: 388,
  join: 436,
  after: 548,
  end: 662,
  total: 752,
} as const;

export const lines = [
  { text: 'Lunch for one.', window: [10, 80] },
  { text: 'Not quite.', window: [190, 262] },
  { text: 'Trillions of microbes eat with you.', window: [446, 540] },
  { text: 'Never a table for one.', window: [566, 654] },
] as const;

export const endLine = 'Feed your crowd.';
