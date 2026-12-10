import { clamp01 } from '../curves';

const GRAVITY = 1500;
const BREATH_AMPLITUDE = 0.012;
const SQUASH_WIDTH_SHARE = 0.7;
const BREATH_WIDTH_SHARE = 0.5;
const SHADOW_SHRINK_HEIGHT = 160;
const SHADOW_FADE_HEIGHT = 110;

type HopArc = { peak: number; riseMs: number };

export function hopArc(launchVelocity: number): HopArc {
  return {
    peak: launchVelocity ** 2 / (2 * GRAVITY),
    riseMs: (launchVelocity / GRAVITY) * 1000,
  };
}

export function mascotScale(breathPhase: number, squash: number) {
  'worklet';
  const breath = Math.sin(breathPhase) * BREATH_AMPLITUDE;
  return {
    scaleX: 1 - squash * SQUASH_WIDTH_SHARE - breath * BREATH_WIDTH_SHARE,
    scaleY: 1 + breath + squash,
  };
}

export function hopShadow(height: number) {
  'worklet';
  return {
    scale: Math.max(0, 1 - height / SHADOW_SHRINK_HEIGHT),
    opacity: clamp01(1 - height / SHADOW_FADE_HEIGHT),
  };
}
