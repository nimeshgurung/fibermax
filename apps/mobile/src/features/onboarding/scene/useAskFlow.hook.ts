import { useEffect, useRef, useState } from 'react';
import { useAnimatedReaction, withSequence, withTiming } from 'react-native-reanimated';
import { maxLines } from '../onboarding.constants';
import { useOnboardingState } from '../onboarding.store';
import { wordCount } from '../onboarding.utils';
import { askBeats } from '../onboarding.motion';
import { useLiveVoice } from '../voice/useLiveVoice.hook';
import { kick } from './cue.utils';
import type { Cue } from './cue.utils';
import { backToMeal, forwardMeal, listen, playAnswer, playExampleDay } from './meal-script.utils';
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
    const heard = wordCount(voice.words);
    if (heard > heardRef.current) kick({ maxRef }, KEY_PULSE.wordKick);
    heardRef.current = heard;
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

type Edits = Readonly<Record<number, string | undefined>>;

function useTypingPulse(scene: SceneNow, saved: string) {
  const meal = scene.look.meal;
  const [edits, setEdits] = useState<Edits>({});
  const [sent, setSent] = useState(-1);
  const [moves, setMoves] = useState(0);
  const wordsRef = useRef(0);
  const mealRef = useRef(meal);
  useEffect(() => {
    mealRef.current = meal;
  });
  const review = scene.look.review;
  const typed = review ? saved : sent === meal ? '' : (edits[meal] ?? '');
  const onTyped = (said: string) => {
    setSent(-1);
    setEdits((before) => ({ ...before, [meal]: said }));
    scene.level.set(
      withSequence(
        withTiming(KEY_PULSE.peak, { duration: KEY_PULSE.rise }),
        withTiming(0, { duration: KEY_PULSE.fall }),
      ),
    );
    const next = spokenWords(said);
    const count = wordCount(said);
    if (count > wordsRef.current) kick(scene, KEY_PULSE.wordKick);
    wordsRef.current = count;
    scene.patch(next.length ? { words: next, line: '' } : { words: next });
  };
  const settle = (after: 'sent' | 'moved') => {
    const now = mealRef.current;
    if (after === 'sent') setEdits((before) => ({ ...before, [now]: undefined }));
    setSent(after === 'sent' ? now : -1);
    if (after === 'moved') setMoves((count) => count + 1);
    wordsRef.current = 0;
  };
  return { typed, onTyped, settle, visit: `${moves}:${review ? saved : ''}` };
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
        backToMeal(cue, askedRef.current);
        return Promise.resolve();
      });
    },
    forward: () => {
      play((cue) => forwardMeal(cue, askedRef.current));
    },
  };
}

function reask(cue: Cue, line?: string) {
  askMeal(cue, cue.look.meal, cue.look.tallyGrams, line);
}

function useMic(play: Play, scene: SceneNow, heard: (transcript: string) => void) {
  const voice = useLiveVoice({
    onFinished: (transcript) => {
      if (transcript.trim().length >= MINIMUM_LETTERS) {
        heard(transcript);
        return;
      }
      play((cue) => {
        reask(cue, maxLines.missed);
        return Promise.resolve();
      });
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
  const speak = () => {
    if (voice.phase !== 'idle') {
      void voice.stop();
      return;
    }
    play(async (cue) => {
      reask(cue);
      listen(cue, 'speak');
      if (await cue.nap(askBeats.listenSettle)) void voice.start();
    });
  };
  return { voice, speak };
}

export function useAskFlow() {
  const { play, scene } = useSceneScript();
  const answer = useOnboardingState().draft.answers[scene.look.meal];
  const typing = useTypingPulse(scene, answer?.said ?? '');
  const startRef = useRef<() => void>(() => undefined);
  const { send, retry, example, back, forward } = useSend(play, async (cue, how) => {
    listen(cue, how);
    if (how === 'speak' && (await cue.nap(askBeats.listenSettle))) startRef.current();
  });
  const { voice, speak } = useMic(play, scene, (transcript) => {
    typing.settle('sent');
    send(transcript, 'speak');
  });
  useEffect(() => {
    startRef.current = () => {
      void voice.start();
    };
  });
  const move = (turn: () => void) => () => {
    typing.settle('moved');
    turn();
  };

  return {
    voice,
    play,
    typed: typing.typed,
    visit: typing.visit,
    review: scene.look.review,
    onTyped: typing.onTyped,
    speak,
    type: () => {
      play((cue) => {
        listen(cue, 'type');
        return Promise.resolve();
      });
    },
    submit: () => {
      if (scene.look.review) {
        move(forward)();
        return;
      }
      send(typing.typed, 'type');
      typing.settle('sent');
    },
    retry,
    example,
    back: move(back),
  };
}
