import { Easing, FadeIn, FadeOut, ReduceMotion } from 'react-native-reanimated';
import { duration, easing } from '../../tokens';

const policy = (reduceMotion: boolean) => (reduceMotion ? ReduceMotion.Always : ReduceMotion.Never);

export function revealIn(reduceMotion: boolean) {
  return FadeIn.duration(duration.standard)
    .easing(Easing.bezier(...easing.decelerate))
    .reduceMotion(policy(reduceMotion));
}

export function revealOut(reduceMotion: boolean) {
  return FadeOut.duration(duration.quick)
    .easing(Easing.bezier(...easing.accelerate))
    .reduceMotion(policy(reduceMotion));
}
