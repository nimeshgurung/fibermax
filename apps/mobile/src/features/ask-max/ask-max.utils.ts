import type { Food } from '@/shared/meals';

export type QuestionId = 'suggest' | 'variety' | 'why' | 'bloating' | 'week';

type AskContext = {
  weekPlants: readonly Food[];
  todayGrams: number;
  goal: number;
  newFood: Food | undefined;
};

type Answer = {
  headline: string;
  detail: string;
};

export const questions: readonly { id: QuestionId; text: string }[] = [
  { id: 'suggest', text: 'Can you suggest a new one?' },
  { id: 'week', text: 'How am I doing this week?' },
  { id: 'variety', text: 'How do I get more variety?' },
  { id: 'why', text: 'Why does fibre matter?' },
  { id: 'bloating', text: 'What if I feel bloated?' },
];

function suggestion(context: AskContext): Answer {
  if (!context.newFood) {
    return {
      headline: 'Every plant on my list, this week. Show-off.',
      detail: 'Try a herb or a spice you never use. They count too.',
    };
  }
  const { label, grams } = context.newFood;
  return {
    headline: `How about ${label.toLowerCase()}?`,
    detail: `About ${grams} g of fibre, and new for your week. Add it next to something you already eat.`,
  };
}

function weekSoFar(context: AskContext): Answer {
  const plants = context.weekPlants.length;
  const left = Math.max(0, context.goal - context.todayGrams);
  return {
    headline: `${plants} different plants so far this week. Nice.`,
    detail:
      left === 0
        ? 'And today is already at your goal. I feel amazing.'
        : `Today is at ${context.todayGrams} g. Any amount counts, and ${left} g more gets you to ${context.goal} g.`,
  };
}

const fixedAnswers: Readonly<Record<'variety' | 'why' | 'bloating', Answer>> = {
  variety: {
    headline: 'One new plant per shop.',
    detail:
      'Frozen berries, a tin of mixed beans, a bag of seeds. Different colours feed different microbes.',
  },
  why: {
    headline: 'It feeds the microbes in your gut.',
    detail:
      'Fed microbes make things that help look after your gut lining. And it keeps you full for longer.',
  },
  bloating: {
    headline: 'Go slower. That’s fine.',
    detail:
      'Add one thing at a time and drink some water. If it doesn’t settle, it’s worth mentioning to your GP.',
  },
};

export function answerFor(id: QuestionId, context: AskContext): Answer {
  if (id === 'suggest') return suggestion(context);
  if (id === 'week') return weekSoFar(context);
  return fixedAnswers[id];
}
