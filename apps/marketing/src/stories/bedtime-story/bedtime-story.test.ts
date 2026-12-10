import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import type * as Rig from '../../shared/max-rig';
import { describe, expect, it, vi } from 'vitest';
import { bedtimeStory } from '.';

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
  'Once upon a tummy...',
  'A tiny crowd lives in you.',
  'Nope.',
  'For the little ones.',
  'Tiny friends. Big appetite.',
  'Feed your microbes.',
];

const textAt = (frame: number) => {
  clock.frame = frame;
  return renderToStaticMarkup(createElement(bedtimeStory.Video)).replaceAll('&#x27;', "'");
};

describe('the bedtime story', () => {
  it('tells each beat once, in order, and ends on the end card', () => {
    const seen: string[] = [];
    for (let frame = 0; frame < bedtimeStory.durationInFrames; frame += 15) {
      const text = textAt(frame);
      beats
        .filter((line) => text.includes(line) && !seen.includes(line))
        .forEach((line) => seen.push(line));
    }
    expect(seen).toEqual(beats);
    expect(textAt(bedtimeStory.durationInFrames - 1)).toContain(beats.at(-1));
  }, 30_000);
});
