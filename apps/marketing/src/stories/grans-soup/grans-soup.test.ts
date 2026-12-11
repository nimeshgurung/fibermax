import { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import { describe, expect, it, vi } from 'vitest';
import { gransSoup } from '.';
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
  return renderToStaticMarkup(createElement(gransSoup.Video));
};

const total = gransSoup.durationInFrames;
const crew = (frame: number) => crewColours(markupAt(frame), gransSoup.id);

describe('gran’s soup', () => {
  it('lets Ade tell it in his own words, one line at a time, then holds the end line', () => {
    const lines = [
      'Six weeks in a new city.',
      'Half empty in here too.',
      'Gran said I eat like a student.',
      'Everyone came back.',
      'Tastes like home. Feels like it too.',
      'Cook something that tastes like home.',
    ];
    const { seen, together } = captionsTold(markupAt, total, lines);
    expect(seen).toEqual(lines);
    expect(together).toBe(1);
    expect(markupAt(total - 1)).toContain(`aria-label="${lines.at(-1) ?? ''}"`);
  }, 60_000);

  it('runs the clock from a late night alone to Sunday with Gran', () => {
    expect(chipsShown(markupAt, total, ['23:10', 'Sunday'])).toEqual(['23:10', 'Sunday']);
  }, 60_000);

  it('keeps two grey friends far away until the soup pours in, then lights everyone', () => {
    for (const frame of [80, 110, 130]) {
      expect(crew(frame)).toEqual({ dull: ['spike', 'pip'], bright: [] });
    }
    for (const frame of [330, 360, 395]) {
      expect(crew(frame)).toEqual({ dull: [], bright: crewIds });
    }
  });

  it('keeps Gran on the call while Ade cooks and while he eats', () => {
    const onTheCall = (frame: number) =>
      /films\/grans-soup\/(cook|table)-gran-/.test(markupAt(frame));
    for (const frame of [150, 220, 420, 500]) expect(onTheCall(frame)).toBe(true);
  });

  it('lets Max narrate from the top band until he hops onto the table', () => {
    for (const frame of [10, 100, 180, 330, 450]) expect(narrating(markupAt(frame))).toBe(true);
    expect(narrating(markupAt(total - 1))).toBe(false);
  });
});
