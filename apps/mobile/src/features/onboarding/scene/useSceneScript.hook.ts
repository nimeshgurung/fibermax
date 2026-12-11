import { usePathname, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { useWindowDimensions } from 'react-native';
import { useLaunched } from '@/shared/launch';
import { fillExampleDay, onboardingState, resetOnboarding } from '../onboarding.store';
import { makeCue } from './cue.utils';
import type { Cue, OnboardingStop } from './cue.utils';
import { openPace, dealCards, gatherChips, openWins } from './plan-script.utils';
import { useScene } from './scene.context';
import { playIntro, playTally } from './tally-script.utils';
import { useScript } from './useScript.hook';

const STOPS: readonly OnboardingStop[] = ['ask', 'tally', 'tweaks', 'pace'];

function stopFrom(pathname: string): OnboardingStop {
  return STOPS.find((stop) => pathname.endsWith(`/${stop}`)) ?? 'ask';
}

export function useSceneScript() {
  const scene = useScene();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { run } = useScript();
  const sceneRef = useRef(scene);
  useEffect(() => {
    sceneRef.current = scene;
  });

  const go = useCallback(
    (stop: OnboardingStop) => {
      router.replace(`/onboarding/${stop}`);
    },
    [router],
  );

  const play = useCallback(
    (script: (cue: Cue) => Promise<void>) => {
      run((step) => script(makeCue(sceneRef.current, step, width / 2, go)));
    },
    [go, run, width],
  );

  return { play, scene };
}

export function useOpening(play: (script: (cue: Cue) => Promise<void>) => void) {
  const pathname = usePathname();
  const firstRef = useRef(stopFrom(pathname));
  const launched = useLaunched();
  useEffect(() => {
    if (!launched) return;
    const stop = firstRef.current;
    resetOnboarding();
    if (stop === 'ask') {
      play(playIntro);
      return;
    }
    fillExampleDay();
    play(async (cue) => {
      const quick = { ...cue, nap: () => Promise.resolve(cue.alive()) };
      await playTally(quick, onboardingState().draft, cue.look.colony);
      if (stop === 'tally' || !cue.alive()) return;
      openWins(quick, onboardingState().draft);
      const top = gatherChips(quick, onboardingState().draft.foods.length);
      await dealCards(quick, onboardingState().draft, top);
      if (stop === 'pace') await openPace(quick, onboardingState().draft);
    });
  }, [launched, play]);
}
