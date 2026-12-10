import { PaintStyle, Skia, StrokeCap, StrokeJoin } from '@shopify/react-native-skia';
import type { SkPicture } from '@shopify/react-native-skia';
import { useEffect, useMemo, useRef } from 'react';
import { useFrameCallback, useSharedValue } from 'react-native-reanimated';
import { usePrefersReducedMotion } from '../../motion';
import { useTheme } from '../../theme';
import { colonySlots, slotPoint } from './colony-math.utils';
import { paintGlows, paintMicrobes } from './colony-paint.utils';
import type { ColonyScene, ColonyState } from './colony-paint.utils';
import { colonyFountain, colonyMeasure, colonyMotion } from './gut-colony.constants';
import type { ColonyBurst, ColonyZone } from './gut-colony.types';

export type ColonyInput = {
  kinds: readonly number[];
  progress: number;
  dimmed: boolean;
  zoneTop: number;
  zoneBottom: number;
  burstFrom: ColonyBurst | null;
  popIn?: boolean;
};

type Command = {
  seq: number;
  kinds: readonly number[];
  burst: ColonyBurst | null;
  keep: number;
  pop: boolean;
};

const slots = colonySlots();
const ALREADY_THERE = -9;
const DIMMED = 0.22;

function emptyPicture(width: number, height: number): SkPicture {
  const recorder = Skia.PictureRecorder();
  recorder.beginRecording(Skia.XYWHRect(0, 0, width, height));
  return recorder.finishRecordingAsPicture();
}

function sameKinds(previous: readonly number[], next: readonly number[]): boolean {
  return previous.length === next.length && previous.every((kind, index) => next[index] === kind);
}

function grows(previous: readonly number[], next: readonly number[]): boolean {
  return next.length > previous.length && previous.every((kind, index) => next[index] === kind);
}

function between(low: number, high: number): number {
  'worklet';
  return low + Math.random() * (high - low);
}

function applyCommand(state: ColonyState, command: Command, zone: ColonyZone, t: number) {
  'worklet';
  const keep = command.keep;
  state.kinds = [...command.kinds];
  state.born.length = keep;
  state.x.length = keep;
  state.y.length = keep;
  state.vx.length = keep;
  state.vy.length = keep;
  for (let index = keep; index < command.kinds.length; index += 1) {
    const home = slotPoint(slots[index % slots.length] ?? { u: 0, v: 0 }, zone);
    const burst = command.burst;
    const order = index - keep;
    state.born.push(
      burst
        ? t + colonyFountain.delay + order * colonyFountain.stagger
        : command.pop
          ? t
          : ALREADY_THERE,
    );
    state.x.push(
      burst ? burst.x + between(-colonyFountain.spreadX, colonyFountain.spreadX) : home.x,
    );
    state.y.push(
      burst ? burst.y + between(colonyFountain.riseAbove, colonyFountain.dropBelow) : home.y,
    );
    state.vx.push(burst ? between(-colonyFountain.sideSpeed, colonyFountain.sideSpeed) : 0);
    state.vy.push(burst ? between(colonyFountain.fastestRise, colonyFountain.slowestRise) : 0);
  }
}

function approach(current: number, target: number, rate: number, dt: number): number {
  'worklet';
  return current + (target - current) * (1 - Math.exp(-dt * rate));
}

type Live = { seq: number; mood: number; dim: number; top: number; bottom: number; last: number };
type Targets = { progress: number; dim: number; top: number; bottom: number };

function stepLive(now: Live, goal: Targets, t: number, still: boolean): Live & { dt: number } {
  'worklet';
  const dt = now.last < 0 ? 0 : Math.min(colonyMotion.maxStep, Math.max(0, t - now.last));
  const ease = (from: number, to: number, rate: number) =>
    still ? to : approach(from, to, rate, dt);
  return {
    seq: now.seq,
    last: t,
    dt,
    mood: ease(now.mood, goal.progress, colonyMotion.moodRate),
    dim: ease(now.dim, goal.dim, colonyMotion.dimRate),
    top: ease(now.top, goal.top, colonyMotion.zoneRate),
    bottom: ease(now.bottom, goal.bottom, colonyMotion.zoneRate),
  };
}

function recordColony(colony: ColonyState, scene: ColonyScene, height: number): SkPicture {
  'worklet';
  const recorder = Skia.PictureRecorder();
  const canvas = recorder.beginRecording(Skia.XYWHRect(0, 0, scene.width, height));
  const glow = Skia.Paint();
  glow.setAntiAlias(true);
  const stroke = Skia.Paint();
  stroke.setAntiAlias(true);
  stroke.setStyle(PaintStyle.Stroke);
  stroke.setStrokeCap(StrokeCap.Round);
  stroke.setStrokeJoin(StrokeJoin.Round);
  const fill = Skia.Paint();
  fill.setAntiAlias(true);
  paintGlows(canvas, glow, scene);
  paintMicrobes(canvas, { stroke, fill }, colony, scene);
  return recorder.finishRecordingAsPicture();
}

function useColonyTargets(input: ColonyInput) {
  const command = useSharedValue<Command>({
    seq: 0,
    kinds: input.kinds,
    burst: null,
    keep: 0,
    pop: false,
  });
  const targets = useSharedValue<Targets>({
    progress: input.progress,
    dim: 1,
    top: input.zoneTop,
    bottom: input.zoneBottom,
  });
  const previousKindsRef = useRef(input.kinds);
  const seqRef = useRef(0);

  useEffect(() => {
    const previous = previousKindsRef.current;
    previousKindsRef.current = input.kinds;
    if (sameKinds(previous, input.kinds)) return;
    seqRef.current += 1;
    const growing = grows(previous, input.kinds);
    command.set({
      seq: seqRef.current,
      kinds: input.kinds,
      burst: input.burstFrom && growing ? input.burstFrom : null,
      keep: growing ? previous.length : 0,
      pop: growing && Boolean(input.popIn),
    });
  }, [command, input.burstFrom, input.kinds, input.popIn]);

  useEffect(() => {
    targets.set({
      progress: Math.min(1, Math.max(0, input.progress)),
      dim: input.dimmed ? DIMMED : 1,
      top: input.zoneTop,
      bottom: input.zoneBottom,
    });
  }, [input.dimmed, input.progress, input.zoneBottom, input.zoneTop, targets]);

  return { command, targets };
}

export function useColonyPicture(input: ColonyInput, width: number, height: number) {
  const { palette } = useTheme();
  const still = usePrefersReducedMotion();
  const picture = useSharedValue(useMemo(() => emptyPicture(width, height), [width, height]));
  const { command, targets } = useColonyTargets(input);
  const live = useSharedValue<Live>({
    seq: -1,
    mood: input.progress,
    dim: 1,
    top: input.zoneTop,
    bottom: input.zoneBottom,
    last: -1,
  });
  const state = useSharedValue<ColonyState>({ kinds: [], born: [], x: [], y: [], vx: [], vy: [] });
  const scenery = useMemo(() => ({ hue: palette.hue, families: palette.families }), [palette]);

  useFrameCallback((frame) => {
    const t = frame.timestamp / 1000;
    const now = live.get();
    const next = stepLive(now, targets.get(), t, still);
    const zone = {
      left: colonyMeasure.sideMargin,
      right: width - colonyMeasure.sideMargin,
      top: next.top,
      bottom: next.bottom,
      floor: next.bottom,
      arch: 0,
    };
    const order = command.get();
    state.modify((colony) => {
      'worklet';
      if (order.seq !== now.seq) applyCommand(colony, order, zone, t);
      const scene = {
        t,
        dt: next.dt,
        width,
        ...scenery,
        mood: next.mood,
        dim: next.dim,
        zone,
        still,
        slots,
      };
      picture.set(recordColony(colony, scene, height));
      return colony;
    }, false);
    live.set({
      seq: order.seq,
      last: t,
      mood: next.mood,
      dim: next.dim,
      top: next.top,
      bottom: next.bottom,
    });
  });

  return picture;
}
