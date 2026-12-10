import { Skia, TileMode } from '@shopify/react-native-skia';
import type { SkCanvas, SkPaint } from '@shopify/react-native-skia';
import type { HueFamily } from '../../tokens';
import { hash, hslToRgb, noise, slotPoint } from './colony-math.utils';
import { colonyGlows, colonyMeasure, colonyMotion, microbeLook } from './gut-colony.constants';
import type { ColonyRgb, ColonySlot, ColonyZone } from './gut-colony.types';
import { drawMicrobe } from './microbe-shapes.utils';
import type { MicrobePens } from './microbe-shapes.utils';

export type ColonyState = {
  kinds: number[];
  born: number[];
  x: number[];
  y: number[];
  vx: number[];
  vy: number[];
  gone: number[];
};

export type ColonyScene = {
  t: number;
  dt: number;
  beat: number;
  width: number;
  hue: number;
  families: readonly HueFamily[];
  mood: number;
  dim: number;
  zone: ColonyZone;
  still: boolean;
  slots: readonly ColonySlot[];
};

const FULL_TURN = Math.PI * 2;
const DESIGN_WIDTH = 390;
const NON_PLANT = { fill: [5, 74], line: [6, 46] } as const;

function microbeColours(kind: number, scene: ColonyScene): { fill: ColonyRgb; line: ColonyRgb } {
  'worklet';
  const family = kind < 0 ? undefined : scene.families[kind % scene.families.length];
  if (!family) {
    return {
      fill: hslToRgb(scene.hue, NON_PLANT.fill[0], NON_PLANT.fill[1]),
      line: hslToRgb(scene.hue, NON_PLANT.line[0], NON_PLANT.line[1]),
    };
  }
  const mood = scene.mood ** microbeLook.moodEasing;
  const [shift, scale, lightness] = family;
  const saturation = (26 + (90 - 26) * mood) * scale;
  return {
    fill: hslToRgb(scene.hue + shift, saturation, lightness),
    line: hslToRgb(scene.hue + shift, saturation * 0.9, lightness * 0.42),
  };
}

export function paintGlows(canvas: SkCanvas, paint: SkPaint, scene: ColonyScene) {
  'worklet';
  const mood = scene.mood ** microbeLook.moodEasing;
  const { top, bottom } = scene.zone;
  for (const glow of colonyGlows) {
    const x = (glow.x * scene.width) / DESIGN_WIDTH;
    const y = top + (bottom - top) * glow.depth;
    const [r, g, b] = hslToRgb(scene.hue + glow.hueShift, 20 + 72 * mood, 84 - 4 * mood);
    const [er, eg, eb] = hslToRgb(scene.hue, 80, 85);
    paint.setShader(
      Skia.Shader.MakeRadialGradient(
        { x, y },
        glow.radius,
        [Float32Array.of(r, g, b, 0.5 * mood), Float32Array.of(er, eg, eb, 0)],
        null,
        TileMode.Clamp,
      ),
    );
    canvas.drawRect(Skia.XYWHRect(0, 0, scene.width, colonyMeasure.glowHeight), paint);
  }
  paint.setShader(null);
}

function settle(
  state: ColonyState,
  index: number,
  home: { x: number; y: number },
  scene: ColonyScene,
) {
  'worklet';
  const x = state.x[index] ?? home.x;
  const y = state.y[index] ?? home.y;
  if (scene.still) {
    state.x[index] = home.x;
    state.y[index] = home.y;
    return;
  }
  const vx =
    (state.vx[index] ?? 0) +
    ((home.x - x) * colonyMotion.pull - (state.vx[index] ?? 0) * colonyMotion.drag) * scene.dt;
  const vy =
    (state.vy[index] ?? 0) +
    ((home.y - y) * colonyMotion.pull - (state.vy[index] ?? 0) * colonyMotion.drag) * scene.dt;
  state.vx[index] = vx;
  state.vy[index] = vy;
  state.x[index] = x + vx * scene.dt;
  state.y[index] = y + vy * scene.dt;
}

function sizeScale(zone: ColonyZone): number {
  'worklet';
  const span = colonyMeasure.fullSizeSpan;
  const share =
    colonyMeasure.smallestScale +
    (1 - colonyMeasure.smallestScale) * ((zone.bottom - zone.top - span) / span);
  return Math.min(1, Math.max(colonyMeasure.smallestScale, share));
}

type Microbe = { kind: number; index: number; live: number; spot: { x: number; y: number } };

function growth(born: number, scene: ColonyScene): number {
  'worklet';
  if (scene.still) return 1;
  return Math.min(1, Math.max(0, (scene.t - born) / colonyMotion.popSeconds));
}

function leaving(gone: number, scene: ColonyScene): number {
  'worklet';
  if (gone < 0) return 1;
  const left = Math.min(1, Math.max(0, (scene.t - gone) / colonyMotion.leaveSeconds));
  return 1 - left * left * (3 - 2 * left);
}

function popScale(grown: number): number {
  'worklet';
  return grown < 1 ? 0.4 + 0.6 * grown + 0.4 * Math.sin(grown * Math.PI) : 1;
}

function poseOf(microbe: Microbe, state: ColonyState, scene: ColonyScene, zoneScale: number) {
  'worklet';
  const { kind, index, live, spot } = microbe;
  const phase = hash(index, 9) * 100;
  const grown = growth(state.born[index] ?? 0, scene);
  const depth = 0.7 + hash(index, 7) * 0.42;
  return {
    shape: kind < 0 ? index % 2 : kind % 10,
    x: state.x[index] ?? spot.x,
    y: state.y[index] ?? spot.y,
    angle:
      hash(index, 8) * FULL_TURN +
      noise(scene.beat * colonyMotion.spinSpeed + phase, 3) * colonyMotion.spin * live +
      (1 - grown) * colonyMotion.popSpin,
    scale: depth * popScale(grown) * zoneScale * leaving(state.gone[index] ?? -1, scene),
    wiggle: scene.beat * colonyMotion.wiggleSpeed + phase,
    alpha: scene.dim * (depth < colonyMotion.nearDepth ? colonyMotion.hiddenAlpha : 1),
  };
}

function driftHome(
  index: number,
  spot: { x: number; y: number },
  scene: ColonyScene,
  live: number,
) {
  'worklet';
  const drift = scene.beat * colonyMotion.driftSpeed + hash(index, 9) * 100;
  return {
    x: spot.x + noise(drift, 1) * colonyMotion.driftX * live,
    y: spot.y + noise(drift, 2) * colonyMotion.driftY * live,
  };
}

export function paintMicrobes(
  canvas: SkCanvas,
  pens: MicrobePens,
  state: ColonyState,
  scene: ColonyScene,
) {
  'worklet';
  const live = colonyMotion.liveFloor + colonyMotion.liveRange * scene.mood;
  const zoneScale = sizeScale(scene.zone);
  state.kinds.forEach((kind, index) => {
    const slot = scene.slots[index % scene.slots.length];
    if (!slot || scene.t < (state.born[index] ?? 0)) return;
    if (leaving(state.gone[index] ?? -1, scene) <= 0) return;
    const spot = slotPoint(slot, scene.zone);
    settle(state, index, driftHome(index, spot, scene, live), scene);
    const pose = poseOf({ kind, index, live, spot }, state, scene, zoneScale);
    drawMicrobe(canvas, pens, pose, microbeColours(kind, scene));
  });
}
