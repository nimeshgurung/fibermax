import { colonyNoise } from '@fibermax/design-system';
import { useEffect } from 'react';
import { useFrameCallback, useSharedValue } from 'react-native-reanimated';

const FOLLOW_RATE = 14;
const NOISE_RATE = 9;
const NOISE_SEED = 4;
const FLOOR = 0.35;
const SWING = 0.65;
const MAX_STEP = 0.05;

export function useVoiceAmp(listening: boolean) {
  const amp = useSharedValue(0);
  const live = useSharedValue(0);
  useEffect(() => {
    live.set(listening ? 1 : 0);
  }, [listening, live]);
  useFrameCallback((frame) => {
    const dt = Math.min(MAX_STEP, (frame.timeSincePreviousFrame ?? 0) / 1000);
    const seconds = frame.timestamp / 1000;
    const target = live.get()
      ? FLOOR + SWING * Math.abs(colonyNoise(seconds * NOISE_RATE, NOISE_SEED))
      : 0;
    const next = amp.get() + (target - amp.get()) * (1 - Math.exp(-dt * FOLLOW_RATE));
    if (next !== amp.get()) amp.set(next);
  });
  return { amp, live };
}
