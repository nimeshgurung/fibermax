import { hsl, withAlpha } from '@fibermax/design-system/tokens';
import { between, clamp, hash, lerp, noise, seededRandom, TAU } from './colony-math.utils';
import { drawMicrobe, microbeColours, palette, shapeOfKind } from './microbe-drawing.utils';

const COLONY_CAPACITY = 76;
const MICROBES_PER_GRAM = 2.3;
const STARTING_MICROBES = 5;
const SCREEN = { width: 390, height: 844 } as const;

export type Zone = { x0: number; x1: number; y0: number; y1: number };

export type Microbe = {
  index: number;
  kind: number;
  born: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  angle: number;
  depth: number;
};

type Slot = { u: number; v: number };

function placeSlots(): readonly Slot[] {
  const random = seededRandom(41);
  const slots: Slot[] = [];
  let spacing = 34;
  const farEnough = (u: number, v: number) =>
    slots.every((q) => ((q.u - u) * 346) ** 2 + ((q.v - v) * 270) ** 2 > spacing * spacing);
  for (let i = 0; i < COLONY_CAPACITY; i++) {
    let u = 0;
    let v = 0;
    let tries = 0;
    let placed = false;
    while (!placed && tries < 900) {
      u = random();
      v = random();
      placed = farEnough(u, v);
      if (++tries % 60 === 0) spacing *= 0.94;
    }
    slots.push({ u, v });
  }
  return slots;
}

const slots = placeSlots();

function slotPosition(index: number, zone: Zone) {
  const slot = slots[index % COLONY_CAPACITY] ?? { u: 0, v: 0 };
  return { x: lerp(zone.x0, zone.x1, slot.u), y: lerp(zone.y0, zone.y1, slot.v) };
}

function createMicrobe(index: number, kind: number, zone: Zone, born = -9): Microbe {
  const home = slotPosition(index, zone);
  return {
    index,
    kind,
    born,
    x: home.x,
    y: home.y,
    vx: 0,
    vy: 0,
    phase: hash(index, 9) * 100,
    angle: hash(index, 8) * TAU,
    depth: 0.7 + hash(index, 7) * 0.42,
  };
}

export function startingColony(zone: Zone): Microbe[] {
  return Array.from({ length: STARTING_MICROBES }, (_, index) => createMicrobe(index, -1, zone));
}

type Fountain = {
  kind: number;
  grams: number;
  origin: { x: number; y: number };
  time: number;
};

export function fountain(colony: Microbe[], burst: Fountain, zone: Zone, still: boolean) {
  const wanted = Math.max(burst.grams ? 1 : 0, Math.round(burst.grams * MICROBES_PER_GRAM));
  const count = Math.min(wanted, COLONY_CAPACITY - colony.length);
  for (let q = 0; q < count; q++) {
    const microbe = createMicrobe(
      colony.length,
      burst.kind,
      zone,
      still ? -9 : burst.time + q * 0.045,
    );
    if (!still) {
      microbe.x = burst.origin.x + between(-14, 14);
      microbe.y = burst.origin.y + between(-4, 8);
      microbe.vx = between(-190, 190);
      microbe.vy = between(-620, -340);
    }
    colony.push(microbe);
  }
}

type GutFrame = {
  time: number;
  dt: number;
  mood: number;
  zone: Zone;
  still: boolean;
  dark: boolean;
};

function paintGlows(context: CanvasRenderingContext2D, frame: GutFrame) {
  const vivid = Math.pow(frame.mood, 0.62);
  const spots = [
    [105, lerp(frame.zone.y0, frame.zone.y1, 0.35), 180],
    [300, lerp(frame.zone.y0, frame.zone.y1, 0.75), 160],
  ] as const;
  for (const [x, y, radius] of spots) {
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
    const light = frame.dark ? lerp(30, 34, vivid) : lerp(84, 80, vivid);
    const centre = hsl(palette.hue + (x > 200 ? 24 : -6), lerp(20, 92, vivid), light);
    gradient.addColorStop(0, withAlpha(centre, 0.5 * vivid));
    gradient.addColorStop(1, withAlpha(hsl(palette.hue, 80, frame.dark ? 30 : 85), 0));
    context.fillStyle = gradient;
    context.fillRect(0, 0, SCREEN.width, 560);
  }
}

function settle(microbe: Microbe, frame: GutFrame) {
  const live = 0.3 + 0.7 * frame.mood;
  const home = slotPosition(microbe.index, frame.zone);
  const drift = frame.time * 0.12 * live + microbe.phase;
  const targetX = home.x + noise(drift, 1) * 14 * live;
  const targetY = home.y + noise(drift, 2) * 12 * live;
  if (frame.still) {
    microbe.x = targetX;
    microbe.y = targetY;
    return;
  }
  microbe.vx += ((targetX - microbe.x) * 5 - microbe.vx * 3.1) * frame.dt;
  microbe.vy += ((targetY - microbe.y) * 5 - microbe.vy * 3.1) * frame.dt;
  microbe.x += microbe.vx * frame.dt;
  microbe.y += microbe.vy * frame.dt;
}

function popIn(age: number, length: number, still: boolean) {
  const shown = still ? 1 : clamp(age / length);
  return { shown, scale: shown < 1 ? 0.4 + 0.6 * shown + 0.4 * Math.sin(shown * Math.PI) : 1 };
}

export function paintGut(context: CanvasRenderingContext2D, colony: Microbe[], frame: GutFrame) {
  context.clearRect(0, 0, SCREEN.width, SCREEN.height);
  paintGlows(context, frame);
  const live = 0.3 + 0.7 * frame.mood;
  const { zone, time } = frame;
  const zoneScale = clamp(0.62 + (0.38 * (zone.y1 - zone.y0 - 135)) / 135, 0.62, 1);
  for (const microbe of colony) {
    if (time < microbe.born) continue;
    settle(microbe, frame);
    const { shown, scale } = popIn(time - microbe.born, 0.5, frame.still);
    context.globalAlpha = microbe.depth < 0.95 ? 0.8 : 1;
    drawMicrobe(context, {
      shape: microbe.kind < 0 ? microbe.index % 2 : shapeOfKind(microbe.kind),
      x: microbe.x,
      y: microbe.y,
      angle:
        microbe.angle + noise(time * 0.1 * live + microbe.phase, 3) * 1.3 * live + (1 - shown) * 3,
      scale: microbe.depth * scale * zoneScale,
      colours: microbeColours(microbe.kind, frame.mood),
      wiggle: time * 3 * live + microbe.phase,
    });
  }
  context.globalAlpha = 1;
}

export const gutScreen = SCREEN;
