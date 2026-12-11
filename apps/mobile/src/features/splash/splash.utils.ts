import type { LaunchFrame } from '@/shared/launch';
import { splashBeats } from './splash.motion';

type SplashMove = { dx: number; dy: number; scale: number };

export function moveTo(
  frame: LaunchFrame,
  screen: { width: number; height: number },
  size: number,
): SplashMove {
  return {
    dx: frame.x + frame.width / 2 - screen.width / 2,
    dy: frame.y + frame.height / 2 - screen.height / 2,
    scale: frame.width / size,
  };
}

export type SplashSteps = {
  hideNative: () => void;
  wait: (ms: number) => Promise<boolean>;
  hop: () => void;
  measure: () => Promise<LaunchFrame | null>;
  land: (frame: LaunchFrame) => void;
  fade: () => void;
  alive: () => boolean;
};

function settle(steps: SplashSteps, frame: LaunchFrame | null) {
  if (frame) steps.land(frame);
  else steps.fade();
}

export async function playSplash(steps: SplashSteps) {
  steps.hideNative();
  if (!(await steps.wait(splashBeats.nativeFade + splashBeats.settle))) return;
  steps.hop();
  if (!(await steps.wait(splashBeats.hopLands + splashBeats.afterHop))) return;
  const frame = await steps.measure();
  if (steps.alive()) settle(steps, frame);
}
