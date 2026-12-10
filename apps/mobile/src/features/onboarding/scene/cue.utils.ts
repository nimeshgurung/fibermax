import type { Scene } from './scene.types';
import type { ScriptStep } from './useScript.hook';

export type OnboardingStop = 'ask' | 'tally' | 'tweaks' | 'pace';

export type Cue = Scene &
  ScriptStep & {
    frame: () => Promise<boolean>;
    go: (stop: OnboardingStop) => void;
    centre: number;
  };

export function makeCue(
  scene: Scene,
  step: ScriptStep,
  centre: number,
  go: (stop: OnboardingStop) => void,
): Cue {
  return {
    ...scene,
    ...step,
    nap: (ms) => step.nap(scene.still ? 0 : ms),
    frame: () =>
      new Promise((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            resolve(step.alive());
          });
        });
      }),
    go,
    centre,
  };
}

export function kick(cue: Pick<Scene, 'maxRef'>, impulse: number) {
  cue.maxRef.current?.kick(impulse);
}

export function jump(cue: Pick<Scene, 'maxRef'>, velocity: number) {
  cue.maxRef.current?.jump(velocity);
}

export function later(cue: Cue, ms: number, then: () => void) {
  void cue.nap(ms).then((alive) => {
    if (alive) then();
  });
}
