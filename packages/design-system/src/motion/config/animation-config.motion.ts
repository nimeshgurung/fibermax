import { Easing, ReduceMotion } from 'react-native-reanimated';
import type {
  EasingFunctionFactory,
  WithSpringConfig,
  WithTimingConfig,
} from 'react-native-reanimated';
import { approachRate, duration, easing, spring } from '../../tokens';
import type { ApproachRateToken, DurationToken, EasingToken, SpringName } from '../../tokens';
import { approachDuration } from '../curves';

type TimingOptions = {
  easing?: EasingToken;
  reduceMotion?: boolean;
};

type SpringOptions = {
  velocity?: number;
  reduceMotion?: boolean;
};

const easingCurves = Object.fromEntries(
  Object.entries(easing).map(([name, [x1, y1, x2, y2]]) => [name, Easing.bezier(x1, y1, x2, y2)]),
) as Record<EasingToken, EasingFunctionFactory>;

export function easingCurve(curve: EasingToken) {
  return easingCurves[curve].factory();
}

const motionPolicy = (reduceMotion: boolean) =>
  reduceMotion ? ReduceMotion.Always : ReduceMotion.Never;

export function timingConfig(
  length: DurationToken | number,
  { easing: curve = 'standard', reduceMotion = false }: TimingOptions = {},
): WithTimingConfig {
  return {
    duration: typeof length === 'number' ? length : duration[length],
    easing: easingCurves[curve],
    reduceMotion: motionPolicy(reduceMotion),
  };
}

export function springConfig(
  name: SpringName,
  { velocity = 0, reduceMotion = false }: SpringOptions = {},
): WithSpringConfig {
  return { ...spring[name], velocity, reduceMotion: motionPolicy(reduceMotion) };
}

export function approachConfig(rate: ApproachRateToken): WithTimingConfig {
  return {
    duration: approachDuration(approachRate[rate]),
    easing: Easing.out(Easing.exp),
    reduceMotion: ReduceMotion.Never,
  };
}
