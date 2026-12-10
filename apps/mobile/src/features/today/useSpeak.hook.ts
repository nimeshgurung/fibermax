import { useCallback, useRef, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import type { ComponentRef } from 'react';
import type { View } from 'react-native';
import { spokenMeals } from '@/shared/meals';
import type { Food } from '@/shared/meals';
import type { SpokenWord } from './SpokenWords.component';
import { wait, windowRect } from './useFeeding.hook';
import type { FeedSource } from './useFeeding.hook';
import type { TodayRun } from './useTodayRun.hook';

type ViewHandle = ComponentRef<typeof View>;

const BEATS = {
  settle: 520,
  wordMin: 170,
  wordSpread: 120,
  after: 380,
  hit: 190,
  pause: 420,
} as const;
const HIT_KICK = 0.9;

type SetWords = Dispatch<SetStateAction<readonly SpokenWord[]>>;
type Sample = (typeof spokenMeals)[number];

async function typeWords(text: string, live: () => boolean, setWords: SetWords) {
  for (const [index, word] of text.split(' ').entries()) {
    if (!live()) return false;
    setWords((shown) => [
      ...shown,
      { key: `word-${index}`, text: word, fill: null, hidden: false },
    ]);
    await wait(BEATS.wordMin + Math.random() * BEATS.wordSpread);
  }
  return live();
}

async function markHits(
  sample: Sample,
  live: () => boolean,
  setWords: SetWords,
  react: { fill: (food: Food) => string; kick: () => void },
) {
  for (const [index, food] of sample.hits) {
    if (!live()) return false;
    const fill = react.fill(food);
    setWords((shown) => shown.map((item, at) => (at === index ? { ...item, fill } : item)));
    react.kick();
    await wait(BEATS.hit);
  }
  await wait(BEATS.pause);
  return live();
}

async function wordSources(sample: Sample, views: readonly (ViewHandle | null)[]) {
  const sources: FeedSource[] = [];
  for (const [index, food] of sample.hits) {
    const from = await windowRect(views[index] ?? null);
    if (from) sources.push({ food, from, key: `word-${index}` });
  }
  return sources;
}

export function useSpeak(run: TodayRun) {
  const [words, setWords] = useState<readonly SpokenWord[]>([]);
  const [picked, setPicked] = useState(false);
  const [listening, setListening] = useState(false);
  const wordsRef = useRef<(ViewHandle | null)[]>([]);
  const turnRef = useRef(0);
  const sampleRef = useRef(0);
  const { setPhase, setOverride, maxRef, feeding, eat } = run;

  const reset = useCallback(() => {
    setWords([]);
    setPicked(false);
    setListening(false);
  }, []);

  const cancel = useCallback(() => {
    turnRef.current += 1;
    reset();
    setPhase('home');
    setOverride(null);
  }, [reset, setOverride, setPhase]);

  const hear = useCallback(
    async (sample: Sample, live: () => boolean) => {
      setListening(true);
      const typed = await typeWords(sample.text, live, setWords);
      setListening(false);
      if (!typed) return false;
      await wait(BEATS.after);
      if (!live()) return false;
      return markHits(sample, live, setWords, {
        fill: feeding.chipFill,
        kick: () => maxRef.current?.kick(HIT_KICK),
      });
    },
    [feeding, maxRef],
  );

  const start = useCallback(async () => {
    turnRef.current += 1;
    const turn = turnRef.current;
    const live = () => turn === turnRef.current;
    const sample = spokenMeals[sampleRef.current % spokenMeals.length] ?? spokenMeals[0];
    sampleRef.current += 1;
    setPhase('listen');
    setOverride('listen');
    await wait(BEATS.settle);
    if (!live()) return;
    if (!(await hear(sample, live))) return;
    setPicked(true);
    await eat(await wordSources(sample, wordsRef.current));
    reset();
  }, [eat, hear, reset, setOverride, setPhase]);

  const onWordRef = useCallback((index: number, view: ViewHandle | null) => {
    wordsRef.current[index] = view;
  }, []);

  const shown = words.map((item) => ({ ...item, hidden: feeding.gone.has(item.key) }));

  return { words: shown, picked, listening, start, cancel, onWordRef };
}
