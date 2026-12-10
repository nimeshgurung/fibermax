import { hapticForInteraction, playHaptic, useThemeControls } from '@fibermax/design-system';
import type { MascotHandle, MascotPose } from '@fibermax/design-system';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import { emptyDayProgress, introBeats, maxLines, wellFedProgress } from './onboarding.constants';
import { fillExampleDay, resetOnboarding, submitDay, useOnboardingState } from './onboarding.store';
import { useThinking } from './useThinking.hook';
import { useLiveVoice } from './voice/useLiveVoice.hook';

type AskMode = 'voice' | 'typing';

type AskNotice = keyof typeof maxLines | null;

const INTRO_LINES = [maxLines.wellFed, maxLines.onToast, maxLines.ask] as const;
const INTRO_POSES: readonly MascotPose[] = ['joy', 'tired', 'idle'];

function useIntro(maxRef: RefObject<MascotHandle | null>) {
  const { setProgress } = useThemeControls();
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    setProgress(beat === 0 ? wellFedProgress : emptyDayProgress);
    if (beat === 0) maxRef.current?.hop();
    if (beat >= INTRO_LINES.length - 1) return;
    const wait = beat === 0 ? introBeats.onToastAfterMs : introBeats.askAfterMs;
    const timer = setTimeout(() => {
      setBeat((current) => current + 1);
    }, wait);
    return () => {
      clearTimeout(timer);
    };
  }, [beat, maxRef, setProgress]);
  return {
    line: INTRO_LINES[beat] ?? maxLines.ask,
    pose: INTRO_POSES[beat] ?? 'idle',
    skipIntro: () => {
      setBeat(INTRO_LINES.length - 1);
    },
  };
}

export function useAskStep(maxRef: RefObject<MascotHandle | null>) {
  const router = useRouter();
  const { tally } = useOnboardingState();
  const intro = useIntro(maxRef);
  const [mode, setMode] = useState<AskMode>('voice');
  const [notice, setNotice] = useState<AskNotice>(null);
  const [lastSaid, setLastSaid] = useState('');
  useEffect(() => {
    resetOnboarding();
  }, []);

  useThinking(maxRef, tally === 'loading');

  const send = async (said: string) => {
    setLastSaid(said);
    setNotice(null);
    intro.skipIntro();
    if (await submitDay(said)) {
      router.push('/onboarding/tally');
      return;
    }
    playHaptic(hapticForInteraction.failure);
  };

  const voice = useLiveVoice({
    onFinished: (transcript) => {
      if (transcript.trim().length < 3) {
        setNotice('missed');
        return;
      }
      void send(transcript);
    },
    onUnavailable: () => {
      setNotice('noMic');
      setMode('typing');
    },
  });

  return {
    mode,
    tally,
    voice,
    lastSaid,
    line: stepLine({
      tally,
      notice,
      mode,
      listening: voice.phase === 'listening',
      intro: intro.line,
    }),
    pose: stepPose({ tally, listening: voice.phase !== 'idle', intro: intro.pose }),
    speak: () => {
      intro.skipIntro();
      setNotice(null);
      if (voice.phase === 'idle') void voice.start();
      else void voice.stop();
    },
    type: () => {
      intro.skipIntro();
      setNotice(null);
      setMode('typing');
    },
    speakInstead: () => {
      setNotice(null);
      setMode('voice');
    },
    send: (said: string) => void send(said),
    retry: () => void send(lastSaid),
    example: () => {
      fillExampleDay();
      router.push('/onboarding/tally');
    },
  };
}

type LineInput = {
  tally: string;
  notice: AskNotice;
  mode: AskMode;
  listening: boolean;
  intro: string;
};

function stepLine({ tally, notice, mode, listening, intro }: LineInput): string {
  if (tally === 'loading') return maxLines.thinking;
  if (tally === 'failed') return maxLines.tallyTrouble;
  if (notice) return maxLines[notice];
  if (listening) return '';
  if (mode === 'typing') return maxLines.typing;
  return intro;
}

function stepPose(input: { tally: string; listening: boolean; intro: MascotPose }): MascotPose {
  if (input.tally === 'loading') return 'idle';
  if (input.listening) return 'open';
  return input.intro;
}
