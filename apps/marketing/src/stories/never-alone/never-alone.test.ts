import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import type * as Rig from '../../shared/max-rig';
import { describe, expect, it, vi } from 'vitest';
import { neverAlone } from '.';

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
  'Lunch for one.',
  'Not quite.',
  'Trillions of microbes eat with you.',
  'Never a table for one.',
  'Feed your crowd.',
];

const textAt = (frame: number) => {
  clock.frame = frame;
  return renderToStaticMarkup(createElement(neverAlone.Video)).replaceAll('&#x27;', "'");
};

describe('you never eat alone', () => {
  it('tells each beat once, in order, and ends on the end card', () => {
    const seen: string[] = [];
    for (let frame = 0; frame < neverAlone.durationInFrames; frame += 15) {
      const text = textAt(frame);
      beats
        .filter((line) => text.includes(line) && !seen.includes(line))
        .forEach((line) => seen.push(line));
    }
    expect(seen).toEqual(beats);
    expect(textAt(neverAlone.durationInFrames - 1)).toContain(beats.at(-1));
  }, 30_000);
});
