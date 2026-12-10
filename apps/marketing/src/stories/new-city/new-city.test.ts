import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import type * as Rig from '../../shared/max-rig';
import { describe, expect, it, vi } from 'vitest';
import { newCity } from '.';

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
  'New city. Same three takeaways.',
  "Max's street is half empty.",
  'Week one: something new.',
  'New plants, new neighbours.',
  'Every new plant feeds new microbes.',
  'Aim for 30 plants a week.',
];

const textAt = (frame: number) => {
  clock.frame = frame;
  return renderToStaticMarkup(createElement(newCity.Video)).replaceAll('&#x27;', "'");
};

describe('new city', () => {
  it('tells each beat once, in order, and ends on the end card', () => {
    const seen: string[] = [];
    for (let frame = 0; frame < newCity.durationInFrames; frame += 15) {
      const text = textAt(frame);
      beats
        .filter((line) => text.includes(line) && !seen.includes(line))
        .forEach((line) => seen.push(line));
    }
    expect(seen).toEqual(beats);
    expect(textAt(newCity.durationInFrames - 1)).toContain(beats.at(-1));
  }, 30_000);
});
