import { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import { describe, expect, it, vi } from 'vitest';
import { halfAToast } from '.';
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
  return renderToStaticMarkup(createElement(halfAToast.Video));
};

const total = halfAToast.durationInFrames;
const crew = (frame: number) => crewColours(markupAt(frame), halfAToast.id);

describe('half a toast', () => {
  it('lets Sam tell it in his own words, one line at a time, then holds the end line', () => {
    const lines = [
      'Breakfast is whatever they leave.',
      'One crust. For trillions.',
      'So now I make two.',
      'We sit down for it now.',
      'Breakfast for everyone.',
      'Turns out I was hungry too.',
      'Feed yourself too.',
    ];
    const { seen, together } = captionsTold(markupAt, total, lines);
    expect(seen).toEqual(lines);
    expect(together).toBe(1);
    expect(markupAt(total - 1)).toContain('aria-label="Feed yourself too."');
  }, 60_000);

  it('runs the clock from a rushed morning to week two', () => {
    expect(chipsShown(markupAt, total, ['7:40', '8:50', '21:30', 'Week 2'])).toEqual([
      '7:40',
      '8:50',
      '21:30',
      '7:40',
      'Week 2',
    ]);
  }, 60_000);

  it('keeps the crew grey on one crust and bright once breakfast lands', () => {
    for (const frame of [90, 120, 150]) {
      expect(crew(frame)).toEqual({ dull: crewIds, bright: [] });
    }
    for (const frame of [440, 470, 500]) {
      expect(crew(frame)).toEqual({ dull: [], bright: crewIds });
    }
  });

  it('matches the yawn at the gate with one yawn inside', () => {
    const yawning = (frame: number) => {
      const markup = markupAt(frame);
      return ['gate-sam-yawn', 'bloop-yawn-big'].filter((name) => markup.includes(`${name}.webp`));
    };
    expect(yawning(200)).toEqual(['gate-sam-yawn']);
    expect(yawning(230)).toEqual(['bloop-yawn-big']);
  });

  it('lets Max narrate from the top band until he hops onto the bench', () => {
    for (const frame of [10, 100, 180, 230, 290, 370, 460, 560]) {
      expect(narrating(markupAt(frame))).toBe(true);
    }
    expect(narrating(markupAt(total - 1))).toBe(false);
  });
});
