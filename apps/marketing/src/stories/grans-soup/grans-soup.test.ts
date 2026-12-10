import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import type * as Rig from '../../shared/max-rig';
import { describe, expect, it, vi } from 'vitest';
import { gransSoup } from '.';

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
  'Found it.',
  "Gran's directing.",
  "It's been quiet in here.",
  'Old friends are back.',
  'Some recipes feed more than you.',
  'Feed your microbes.',
];

const textAt = (frame: number) => {
  clock.frame = frame;
  return renderToStaticMarkup(createElement(gransSoup.Video)).replaceAll('&#x27;', "'");
};

describe("Gran's soup", () => {
  it('tells each beat once, in order, and ends on the end card', () => {
    const seen: string[] = [];
    for (let frame = 0; frame < gransSoup.durationInFrames; frame += 15) {
      const text = textAt(frame);
      beats
        .filter((line) => text.includes(line) && !seen.includes(line))
        .forEach((line) => seen.push(line));
    }
    expect(seen).toEqual(beats);
    expect(textAt(gransSoup.durationInFrames - 1)).toContain(beats.at(-1));
  }, 30_000);
});
