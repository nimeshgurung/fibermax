import { useEffect, useRef, useState } from 'react';
import { useAnimatedReaction, withSequence, withTiming } from 'react-native-reanimated';
import { maxLines } from '../onboarding.constants';
import { askBeats } from '../onboarding.motion';
import { useLiveVoice } from '../voice/useLiveVoice.hook';
import { kick } from './cue.utils';
import type { Cue } from './cue.utils';
import { backToMeal, listen, playAnswer, playExampleDay } from './meal-script.utils';
import type { AnswerHow } from './meal-script.utils';
import { askMeal, spokenWords } from './tally-script.utils';
import { useSceneScript } from './useSceneScript.hook';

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
    patch(next.length ? { words: next, line: '' } : { words: next });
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
    scene.patch(next.length ? { words: next, line: '' } : { words: next });
  };
  const clear = () => {
    setTyped('');
    wordsRef.current = 0;
  };
  return { typed, onTyped, clear };
}

type Resume = (cue: Cue, how: AnswerHow) => Promise<void>;

function useSend(play: Play, resume: Resume) {
  const lastRef = useRef<{ said: string; how: AnswerHow }>({ said: '', how: 'speak' });
  const askedRef = useRef({ missed: -1 });
  const send = (said: string, how: AnswerHow) => {
    lastRef.current = { said, how };
    play(async (cue: Cue) => {
      if (await playAnswer(cue, said, askedRef.current)) await resume(cue, how);
    });
  };
  return {
    send,
    retry: () => {
      send(lastRef.current.said, lastRef.current.how);
    },
    example: () => {
      play(playExampleDay);
    },
    back: () => {
      play((cue) => {
        const typing = cue.look.typing;
        backToMeal(cue, askedRef.current);
        if (typing) listen(cue, 'type');
        return Promise.resolve();
      });
    },
  };
}

function reask(cue: Cue, line?: string) {
  askMeal(cue, cue.look.meal, cue.look.tallyGrams, line);
}

export function useAskFlow() {
  const { play, scene } = useSceneScript();
  const typing = useTypingPulse(scene);
  const startRef = useRef<() => void>(() => undefined);
  const { send, retry, example, back } = useSend(play, async (cue, how) => {
    if (how === 'type') typing.clear();
    listen(cue, how);
    if (how === 'speak' && (await cue.nap(askBeats.listenSettle))) startRef.current();
  });
  const voice = useLiveVoice({
    onFinished: (transcript) => {
      if (transcript.trim().length < MINIMUM_LETTERS) {
        play((cue) => {
          reask(cue, maxLines.missed);
          return Promise.resolve();
        });
        return;
      }
      send(transcript, 'speak');
    },
    onUnavailable: () => {
      play((cue) => {
        listen(cue, 'type');
        cue.patch({ line: maxLines.noMic });
        return Promise.resolve();
      });
    },
  });
  useEffect(() => {
    startRef.current = () => {
      void voice.start();
    };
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
        reask(cue);
        listen(cue, 'speak');
        if (await cue.nap(askBeats.listenSettle)) void voice.start();
      });
    },
    type: () => {
      typing.clear();
      play((cue) => {
        reask(cue);
        listen(cue, 'type');
        return Promise.resolve();
      });
    },
    speakInstead: () => {
      play((cue) => {
        reask(cue);
        return Promise.resolve();
      });
    },
    submit: () => {
      send(typing.typed, 'type');
    },
    retry,
    example,
    back: () => {
      typing.clear();
      back();
    },
  };
}
