import { loadAllMascotArt } from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useRef, useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { finishLaunch, measureLaunchLanding } from '@/shared/launch';
import { splashBeats } from './splash.motion';
import { moveTo, playSplash } from './splash.utils';

const nextFrame = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      resolve();
    });
  });

type SplashRun = { live: boolean; timers: ReturnType<typeof setTimeout>[] };

function pause(ms: number, run: SplashRun): Promise<boolean> {
  return new Promise((resolve) => {
    run.timers.push(
      setTimeout(() => {
        resolve(run.live);
      }, ms),
    );
  });
}

const done = (finished?: boolean) => {
  'worklet';
  if (finished) scheduleOnRN(finishLaunch);
};

export function useSplashScript(size: number) {
  const screen = useWindowDimensions();
  const maxRef = useRef<MascotHandle>(null);
  const [ready, setReady] = useState(false);
  const travel = useSharedValue(0);
  const fade = useSharedValue(0);
  const move = useSharedValue({ dx: 0, dy: 0, scale: 1 });
  const screenRef = useRef(screen);

  useEffect(() => {
    void loadAllMascotArt().then(() => {
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (!ready) return;
    const run: SplashRun = { live: true, timers: [] };
    const alive = () => run.live;
    void nextFrame()
      .then(nextFrame)
      .then(() =>
        playSplash({
          hideNative: SplashScreen.hide,
          wait: (ms) => pause(ms, run),
          hop: () => {
            maxRef.current?.kick(splashBeats.kick);
            maxRef.current?.jump(splashBeats.hopVelocity);
          },
          measure: measureLaunchLanding,
          land: (frame) => {
            move.set(moveTo(frame, screenRef.current, size));
            travel.set(
              withTiming(
                1,
                { duration: splashBeats.travel, easing: Easing.inOut(Easing.cubic) },
                done,
              ),
            );
          },
          fade: () => {
            fade.set(
              withTiming(1, { duration: splashBeats.fade, easing: Easing.out(Easing.quad) }, done),
            );
          },
          alive,
        }),
      );
    return () => {
      run.live = false;
      run.timers.forEach(clearTimeout);
    };
  }, [fade, move, ready, size, travel]);

  return { maxRef, ready, travel, fade, move, screen };
}
