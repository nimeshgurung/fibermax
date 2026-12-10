import {
  islandColors,
  timingConfig,
  usePrefersReducedMotion,
  withAlpha,
} from '@fibermax/design-system';
import type { EasingToken, springConfig } from '@fibermax/design-system';
import { Platform, useWindowDimensions } from 'react-native';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { springAll } from './ask-max.motion';

type IslandShape = { w: number; h: number; r: number };
type SpringName = Parameters<typeof springConfig>[0];

export const islandGeometry = {
  top: 11,
  rest: { w: 122, h: 35, r: 20 },
  think: { w: 180, h: 35, r: 20 },
  cardWidth: 370,
  cardCorner: 42,
  openBlur: 7,
} as const;

const SHADOW_LENGTH = 350;
const SHOW_LENGTH = 200;
const WEB = Platform.OS === 'web';

export const islandShadow = [
  { offsetX: 0, offsetY: 22, blurRadius: 60, color: withAlpha(islandColors.shadow, 0.34) },
  { offsetX: 0, offsetY: 2, blurRadius: 8, color: withAlpha(islandColors.shadow, 0.2) },
];

type RevealStep = { to: number; length: number; easing: EasingToken };

const revealSteps: Record<'on' | 'off', Record<'fade' | 'blur' | 'grow', RevealStep>> = {
  on: {
    fade: { to: 1, length: 280, easing: 'cssEaseOut' },
    blur: { to: 0, length: 300, easing: 'cssEaseOut' },
    grow: { to: 1, length: 500, easing: 'overshoot' },
  },
  off: {
    fade: { to: 0, length: 120, easing: 'cssEase' },
    blur: { to: 7, length: 120, easing: 'cssEase' },
    grow: { to: 0.95, length: 120, easing: 'cssEase' },
  },
};

function islandFrame(screen: number, shape: IslandShape, fill: number) {
  'worklet';
  return {
    width: shape.w,
    height: shape.h,
    left: screen / 2 - shape.w / 2,
    borderRadius: Math.min(shape.r, shape.h / 2),
    opacity: fill,
  };
}

export function useIslandShape() {
  const reduceMotion = usePrefersReducedMotion();
  const { width: screen } = useWindowDimensions();
  const w = useSharedValue<number>(islandGeometry.rest.w);
  const h = useSharedValue<number>(islandGeometry.rest.h);
  const r = useSharedValue<number>(islandGeometry.rest.r);
  const shown = useSharedValue(0);
  const raised = useSharedValue(0);
  const fade = useSharedValue(0);
  const blur = useSharedValue<number>(islandGeometry.openBlur);
  const grow = useSharedValue(0.95);

  const go = (to: Partial<IslandShape>, name: SpringName) =>
    springAll({ w, h, r }, to, name, reduceMotion);

  const reveal = (on: boolean) => {
    const steps = revealSteps[on ? 'on' : 'off'];
    const run = (value: SharedValue<number>, step: RevealStep) => {
      value.set(
        withTiming(step.to, timingConfig(step.length, { easing: step.easing, reduceMotion })),
      );
    };
    run(fade, steps.fade);
    run(blur, steps.blur);
    run(grow, steps.grow);
  };

  const show = (on: boolean) => {
    shown.set(
      withTiming(on ? 1 : 0, timingConfig(SHOW_LENGTH, { easing: 'cssEase', reduceMotion })),
    );
  };

  const lift = (on: boolean) => {
    raised.set(
      withTiming(on ? 1 : 0, timingConfig(SHADOW_LENGTH, { easing: 'cssEase', reduceMotion })),
    );
  };

  const shapeStyle = useAnimatedStyle(() =>
    islandFrame(screen, { w: w.get(), h: h.get(), r: r.get() }, shown.get()),
  );
  const shadowStyle = useAnimatedStyle(() =>
    islandFrame(screen, { w: w.get(), h: h.get(), r: r.get() }, shown.get() * raised.get()),
  );

  const contentStyle = useAnimatedStyle(() => {
    const base = { opacity: fade.get(), transform: [{ scale: grow.get() }] };
    return WEB ? { ...base, filter: `blur(${blur.get()}px)` } : base;
  });

  return { go, reveal, show, lift, shapeStyle, shadowStyle, contentStyle };
}
