import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import type * as Rig from '../../shared/max-rig';
import { describe, expect, it, vi } from 'vitest';
import { mondayPromise } from '.';

const clock = vi.hoisted(() => ({ frame: 0 }));

vi.mock('remotion', async (load) => ({
  ...(await load<typeof Remotion>()),
  useCurrentFrame: () => clock.frame,
  Img: (props: { src: string }) => createElement('img', { src: props.src }),
}));

vi.mock('../../shared/max-rig', async (load) => ({
  ...(await load<typeof Rig>()),
  MaxRig: () => null,
}));

const beats = [
  'New week. New me.',
  'Every Wednesday.',
  'Feast. Famine. Repeat.',
  "Don't cut. Add.",
  'One small add a day.',
  "Don't eat less. Feed more.",
  'Small adds. Big crowd.',
];

const textAt = (frame: number) => {
  clock.frame = frame;
  return renderToStaticMarkup(createElement(mondayPromise.Video)).replaceAll('&#x27;', "'");
};

describe('the Monday promise', () => {
  it('tells each beat once, in order, and ends on the end card', () => {
    const seen: string[] = [];
    for (let frame = 0; frame < mondayPromise.durationInFrames; frame += 15) {
      const text = textAt(frame);
      beats
        .filter((line) => text.includes(line) && !seen.includes(line))
        .forEach((line) => seen.push(line));
    }
    expect(seen).toEqual(beats);
    expect(textAt(mondayPromise.durationInFrames - 1)).toContain(beats.at(-1));
  }, 30_000);
});
