import type { Step } from './carousel.types';

export const stepLabel: Readonly<Record<Step, string>> = {
  problem: 'The problem',
  myth: 'Myth',
  fact: 'Fact',
  fix: 'The fix',
  outcome: 'The outcome',
};

export const stepPose = (step: Step) => {
  if (step === 'problem') return 'tired';
  if (step === 'outcome') return 'joy';
  return 'open';
};

export function moodAt(index: number, total: number, step: Step): number {
  if (step === 'outcome') return 1;
  if (step === 'problem' || step === 'myth') return 0.12;
  return 0.35 + (0.45 * index) / Math.max(1, total - 1);
}

export const colonyAt = (mood: number) => Math.round(5 + mood * 17);
