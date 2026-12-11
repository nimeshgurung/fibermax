import { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import { describe, expect, it, vi } from 'vitest';
import { tooMuchTooFast } from '.';
import { captionsTold, chipsShown, crewColours, crewIds, narrating } from '../../shared/two-tables';

const clock = vi.hoisted(() => ({ frame: 0 }));

vi.mock('remotion', async (load) => ({
  ...(await load<typeof Remotion>()),
  useCurrentFrame: () => clock.frame,
  Img: (props: { src: string }) => createElement('img', { src: props.src }),
  OffthreadVideo: (props: { src: string }) => createElement('video', { src: props.src }),
  Sequence: (props: { children: ReactNode }) => props.children,
}));

const markupAt = (frame: number) => {
  clock.frame = frame;
  return renderToStaticMarkup(createElement(tooMuchTooFast.Video));
};

const total = tooMuchTooFast.durationInFrames;
const crew = (frame: number) => crewColours(markupAt(frame), tooMuchTooFast.id);
const upright = crewIds.filter((id) => id !== 'noodle');

describe('too much, too fast', () => {
  it('lets Jordan tell it in his own words, one line at a time, then holds the end line', () => {
    const lines = [
      'Zero fibre to this.',
      'My lot were not ready.',
      'Started small. Stayed small.',
      'One new friend at a time.',
      'Slow was the fast way.',
      'Start small. Keep going.',
    ];
    const { seen, together } = captionsTold(markupAt, total, lines);
    expect(seen).toEqual(lines);
    expect(together).toBe(1);
    expect(markupAt(total - 1)).toContain('aria-label="Start small. Keep going."');
  }, 60_000);

  it('counts the days from the first bowl to week five', () => {
    const chips = ['Day 1', 'Day 3', 'Day 6', 'Day 10', 'Week 5'];
    expect(chipsShown(markupAt, total, chips)).toEqual(chips);
  }, 60_000);

  it('turns the crew from grey to queasy colour when the beans land, and Noodle faints', () => {
    expect(crew(84)).toEqual({ dull: crewIds, bright: [] });
    expect(crew(150)).toEqual({ dull: [], bright: upright });
    expect(markupAt(150)).toContain('noodle-fainted.webp');
  });

  it('seats one new friend at a time until all six are bright', () => {
    const seated = [400, 420, 440, 456, 474, 500].map((frame) => crew(frame));
    expect(seated.map((table) => table.bright.length)).toEqual([2, 3, 4, 5, 6, 6]);
    for (const table of seated) expect(table.dull).toEqual([]);
  });

  it('opens the app on a slow start before the small bowls', () => {
    const app = markupAt(240);
    expect(app).toContain('Start slow.');
    expect(app).toContain('+3 g a week');
    expect(app).toContain('phone-hand.webp');
  });

  it('lets Max narrate from the top band until he hops onto the pot', () => {
    for (const frame of [10, 120, 190, 280, 350, 450, 540]) {
      expect(narrating(markupAt(frame))).toBe(true);
    }
    expect(narrating(markupAt(total - 1))).toBe(false);
  });
});
