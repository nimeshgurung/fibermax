import { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import { describe, expect, it, vi } from 'vitest';
import { mondayPromise } from '.';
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
  return renderToStaticMarkup(createElement(mondayPromise.Video));
};

const total = mondayPromise.durationInFrames;
const crew = (frame: number) => crewColours(markupAt(frame), mondayPromise.id);

describe('the monday promise', () => {
  it('lets Chris tell it in her own words, one line at a time, then holds the end line', () => {
    const lines = [
      'Every Monday. Every Thursday.',
      'Nothing changed in here.',
      'What if I just added something?',
      'One thing at a time.',
      'Then another. Then another.',
      'First diet I didn’t quit. Wasn’t one.',
      'Don’t cut. Add.',
    ];
    const { seen, together } = captionsTold(markupAt, total, lines);
    expect(seen).toEqual(lines);
    expect(together).toBe(1);
    expect(markupAt(total - 1)).toContain(`aria-label="${lines.at(-1) ?? ''}"`);
  }, 60_000);

  it('runs from a strict Monday to a Thursday that still holds, twelve days on', () => {
    const chips = ['Monday', 'Thursday · 23:40', 'Day 3', 'Day 7', 'Day 12', 'Thursday'];
    expect(chipsShown(markupAt, total, chips)).toEqual([
      'Monday',
      'Thursday · 23:40',
      'Monday',
      'Day 3',
      'Day 7',
      'Day 12',
      'Thursday',
    ]);
  }, 60_000);

  it('swaps the no-carbs note for one thing to add', () => {
    expect(markupAt(30)).toContain('aria-label="NO CARBS"');
    for (const frame of [200, 500]) {
      const markup = markupAt(frame);
      expect(markup).toContain('aria-label="add one thing"');
      expect(markup).not.toContain('aria-label="NO CARBS"');
    }
  });

  it('wakes Fuzz and Spike with the berries, then lights the whole crew', () => {
    for (const frame of [110, 140, 160]) {
      expect(crew(frame)).toEqual({ dull: crewIds, bright: [] });
    }
    for (const frame of [306, 315]) {
      expect(crew(frame)).toEqual({
        dull: ['pip', 'wiggle', 'noodle', 'bloop'],
        bright: ['spike', 'fuzz'],
      });
    }
    for (const frame of [345, 370, 395]) {
      expect(crew(frame)).toEqual({ dull: [], bright: crewIds });
    }
  });

  it('lets Max narrate from the top band until he hops onto the table', () => {
    for (const frame of [10, 120, 200, 290, 360, 450]) {
      expect(narrating(markupAt(frame))).toBe(true);
    }
    expect(narrating(markupAt(total - 1))).toBe(false);
  });
});
