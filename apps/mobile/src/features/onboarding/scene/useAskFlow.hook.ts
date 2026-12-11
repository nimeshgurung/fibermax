import { hapticForInteraction, playHaptic } from '@fibermax/design-system';
import { useEffect, useRef, useState } from 'react';
import { useAnimatedReaction, withSequence, withTiming } from 'react-native-reanimated';
import { maxLines } from '../onboarding.constants';
import { askBeats, maxMoves } from '../onboarding.motion';
import { fillExampleDay, onboardingState, submitDay } from '../onboarding.store';
import { useLiveVoice } from '../voice/useLiveVoice.hook';
import { kick } from './cue.utils';
import type { Cue } from './cue.utils';
import { playTally, showAsk, spokenWords } from './tally-script.utils';
import { useSceneScript } from './useSceneScript.hook';
import { playWins } from './wins-script.utils';

const MINIMUM_LETTERS = 3;
const KEY_PULSE = { peak: 0.55, rise: 60, fall: 260, wordKick: 0.35 } as const;

type Play = ReturnType<typeof useSceneScript>['play'];
type SceneNow = ReturnType<typeof useSceneScript>['scene'];
type Voice = ReturnType<typeof useLiveVoice>;

function useVoiceEcho(scene: SceneNow, voice: Voice) {
  const heardRef = useRef(0);
  const live = voice.phase === 'listening' || voice.phase === 'finishing';
  const { patch, level, maxRef } = scene;
  const voiceLevel = voice.level;

  useEffect(() => {
    if (!live) {
      heardRef.current = 0;
      return;
    }
    const next = spokenWords(voice.words);
    if (next.length > heardRef.current) kick({ maxRef }, KEY_PULSE.wordKick);
    heardRef.current = next.length;
    patch({ words: next });
  }, [live, maxRef, patch, voice.words]);

  useAnimatedReaction(
    () => (live ? voiceLevel.get() : -1),
    (current, previous) => {
      if (current >= 0) level.set(current);
      else if (previous !== null && previous >= 0) level.set(0);
    },
  );
}

function useTypingPulse(scene: SceneNow) {
  const [typed, setTyped] = useState('');
  const wordsRef = useRef(0);
  const onTyped = (said: string) => {
    setTyped(said);
    scene.level.set(
      withSequence(
        withTiming(KEY_PULSE.peak, { duration: KEY_PULSE.rise }),
        withTiming(0, { duration: KEY_PULSE.fall }),
      ),
    );
    const next = spokenWords(said);
    if (next.length > wordsRef.current) kick(scene, KEY_PULSE.wordKick);
    wordsRef.current = next.length;
    scene.patch({ words: next });
  };
  return { typed, onTyped };
}

function useSend(play: Play) {
  const lastSaidRef = useRef('');
  const send = (said: string) => {
    lastSaidRef.current = said;
    play(async (cue: Cue) => {
      cue.patch({
        listening: false,
        hint: '',
        thinking: true,
        line: maxLines.thinking,
        pose: 'tired',
        words: spokenWords(said),
      });
      const counted = await submitDay(said);
      if (!cue.alive()) return;
      if (!counted) {
        cue.patch({
          thinking: false,
          step: 'trouble',
          trouble: 'tally',
          line: maxLines.tallyTrouble,
          pose: 'tired',
          words: [],
        });
        playHaptic(hapticForInteraction.failure);
        return;
      }
      await playTally(cue, onboardingState().draft, cue.look.colony);
      if (cue.alive()) await playWins(cue);
    });
  };
  return {
    send,
    retry: () => {
      send(lastSaidRef.current);
    },
    example: () => {
      fillExampleDay();
      play(async (cue) => {
        await playTally(cue, onboardingState().draft, cue.look.colony);
        if (cue.alive()) await playWins(cue);
      });
    },
  };
}

function listen(cue: Cue, how: 'speak' | 'type') {
  cue.patch({
    line: '',
    pose: 'tired',
    listening: true,
    typing: how === 'type',
    hint: how === 'type' ? 'Typing…' : 'Listening…',
    words: [],
  });
  kick(cue, maxMoves.listenKick);
}

export function useAskFlow() {
  const { play, scene } = useSceneScript();
  const typing = useTypingPulse(scene);
  const { send, retry, example } = useSend(play);
  const voice = useLiveVoice({
    onFinished: (transcript) => {
      if (transcript.trim().length < MINIMUM_LETTERS) {
        play((cue) => {
          showAsk(cue);
          cue.patch({ line: maxLines.missed });
          return Promise.resolve();
        });
        return;
      }
      send(transcript);
    },
    onUnavailable: () => {
      play((cue) => {
        listen(cue, 'type');
        cue.patch({ line: maxLines.noMic });
        return Promise.resolve();
      });
    },
  });

  useVoiceEcho(scene, voice);

  return {
    voice,
    play,
    typed: typing.typed,
    onTyped: typing.onTyped,
    speak: () => {
      if (voice.phase !== 'idle') {
        void voice.stop();
        return;
      }
      play(async (cue) => {
        showAsk(cue);
        listen(cue, 'speak');
        if (await cue.nap(askBeats.listenSettle)) void voice.start();
      });
    },
    type: () => {
      play((cue) => {
        showAsk(cue);
        listen(cue, 'type');
        return Promise.resolve();
      });
    },
    speakInstead: () => {
      play((cue) => {
        showAsk(cue);
        return Promise.resolve();
      });
    },
    submit: () => {
      send(typing.typed);
    },
    retry,
    example,
  };
}
