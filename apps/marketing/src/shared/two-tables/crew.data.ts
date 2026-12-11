export const crewIds = ['spike', 'pip', 'wiggle', 'noodle', 'bloop', 'fuzz'] as const;

export type CrewId = (typeof crewIds)[number];

export type CrewLook = 'grey' | 'awake' | 'lit' | 'cheer' | 'queasy';

type CrewStep = readonly [from: number, look: CrewLook];

export type CrewRole = { steps: readonly CrewStep[]; enters?: number };

export type CrewRoles = Partial<Readonly<Record<CrewId, CrewRole>>>;

export type Seat = { x: number; y: number; delay: number; phase: number };

export const seats: Readonly<Record<CrewId, Seat>> = {
  spike: { x: 408, y: 1010, delay: 10, phase: 17 },
  pip: { x: 866, y: 1012, delay: 12, phase: 23 },
  wiggle: { x: 300, y: 1150, delay: 5, phase: 11 },
  noodle: { x: 996, y: 1160, delay: 2, phase: 2 },
  bloop: { x: 236, y: 1462, delay: 7, phase: 5 },
  fuzz: { x: 1052, y: 1452, delay: 0, phase: 8 },
};

type Canvas = { size: readonly [number, number]; unit: number };

export const crewCanvas: Readonly<Record<CrewId, Canvas>> = {
  spike: { size: [321, 394], unit: 0.65 },
  pip: { size: [390, 400], unit: 0.65 },
  wiggle: { size: [307, 468], unit: 0.74 },
  noodle: { size: [341, 427], unit: 0.72 },
  bloop: { size: [320, 462], unit: 0.97 },
  fuzz: { size: [386, 393], unit: 0.81 },
};

export function everyone(
  role: (seat: Seat, id: CrewId) => CrewRole,
  cast: readonly CrewId[] = crewIds,
): CrewRoles {
  return Object.fromEntries(cast.map((id) => [id, role(seats[id], id)]));
}
