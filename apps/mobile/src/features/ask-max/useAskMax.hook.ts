import { duration } from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import { foodCatalogue, useMeals } from '@/shared/meals';
import { answerFor, questions } from './ask-max.utils';
import type { QuestionId } from './ask-max.utils';

type Phase = 'menu' | 'thinking' | 'answer';

export function useAskMax() {
  const meals = useMeals();
  const [phase, setPhase] = useState<Phase>('menu');
  const [asked, setAsked] = useState<QuestionId | null>(null);

  useEffect(() => {
    if (phase !== 'thinking') return undefined;
    const timer = setTimeout(() => {
      setPhase('answer');
    }, duration.celebration);
    return () => {
      clearTimeout(timer);
    };
  }, [phase]);

  const collected = new Set(meals.weekPlants.map((food) => food.label));
  const answer = asked
    ? answerFor(asked, {
        weekPlants: meals.weekPlants,
        todayGrams: meals.todayGrams,
        goal: meals.goal,
        newFood: foodCatalogue.find((food) => !collected.has(food.label)),
      })
    : null;

  return {
    phase,
    question: questions.find((entry) => entry.id === asked)?.text ?? '',
    answer,
    ask: (id: QuestionId) => {
      setAsked(id);
      setPhase('thinking');
    },
    again: () => {
      setAsked(null);
      setPhase('menu');
    },
  };
}
