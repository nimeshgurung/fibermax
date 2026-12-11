import { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import { describe, expect, it, vi } from 'vitest';
import { threePm } from '.';

const clock = vi.hoisted(() => ({ frame: 0 }));

vi.mock('remotion', async (load) => ({
  ...(await load<typeof Remotion>()),
  useCurrentFrame: () => clock.frame,
  Img: (props: { src: string }) => createElement('img', { src: props.src }),
  OffthreadVideo: (props: { src: string }) => createElement('video', { src: props.src }),
  Sequence: (props: { children: ReactNode }) => props.children,
}));

const lines = [
  'Every day. Three o’clock.',
  'Running on toast.',
  'I thought I needed more coffee.',
  'So I started feeding the other lot.',
  'Lunch for trillions.',
  'Three o’clock is just three o’clock now.',
  'A little more fibre. A lot more afternoon.',
];

const times = ['15:02', '15:11', '19:40', '7:10', 'Day 9 · 15:02'];

const markupAt = (frame: number) => {
  clock.frame = frame;
  return renderToStaticMarkup(createElement(threePm.Video));
};

const drawn = (markup: string, name: string) => markup.includes(`films/three-pm/${name}.webp`);

describe('the 3 pm slump', () => {
  it('says each line once, one at a time and in order, then holds the end line', () => {
    const told: string[] = [];
    for (let frame = 0; frame < threePm.durationInFrames; frame += 3) {
      const markup = markupAt(frame);
      const showing = lines.filter((line) => markup.includes(`aria-label="${line}"`));
      expect(showing.length).toBeLessThanOrEqual(1);
      const [line] = showing;
      if (line && told.at(-1) !== line) told.push(line);
    }
    expect(told).toEqual(lines);
    expect(markupAt(threePm.durationInFrames - 1)).toContain(`aria-label="${lines.at(-1) ?? ''}"`);
  }, 60_000);

  it('runs the clock from the slump to day nine', () => {
    const shown: string[] = [];
    for (let frame = 0; frame < threePm.durationInFrames; frame += 3) {
      const markup = markupAt(frame);
      const time = times.find((text) => markup.includes(`>${text}</div>`));
      if (time && shown.at(-1) !== time) shown.push(time);
    }
    expect(shown).toEqual(times);
  }, 60_000);

  it('keeps the crew grey only until the food lands, then every one is bright', () => {
    const crew = ['fuzz', 'noodle', 'bloop', 'wiggle', 'spike', 'pip'];
    const hungry = [markupAt(100), markupAt(250)];
    const fed = [markupAt(460), markupAt(490), markupAt(520)];
    for (const name of crew) {
      for (const markup of hungry) {
        expect(drawn(markup, `${name}-grey`)).toBe(true);
        expect(drawn(markup, `${name}-lit`)).toBe(false);
      }
      for (const markup of fed) {
        expect(drawn(markup, `${name}-lit`)).toBe(true);
        expect(drawn(markup, `${name}-grey`)).toBe(false);
      }
    }
  });

  it('lets Max narrate from the top band until he hops down to the desk', () => {
    const narrating = (frame: number) =>
      /films\/narrator\/(tired|open|idle|joy)\.webp/.test(markupAt(frame));
    for (const frame of [10, 100, 180, 260, 330, 470, 560]) expect(narrating(frame)).toBe(true);
    expect(narrating(threePm.durationInFrames - 1)).toBe(false);
  });
});
