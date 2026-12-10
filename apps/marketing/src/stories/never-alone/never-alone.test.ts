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
  it('plays each line once, one at a time and in order, then holds the end line', () => {
    const told: string[] = [];
    for (let frame = 0; frame < neverAlone.durationInFrames; frame += 5) {
      const text = textAt(frame);
      const showing = beats.filter((line) => text.includes(line));
      expect(showing.length).toBeLessThanOrEqual(1);
      const [line] = showing;
      if (line && told.at(-1) !== line) told.push(line);
    }
    expect(told).toEqual(beats);
    expect(textAt(neverAlone.durationInFrames - 1)).toContain(beats.at(-1));
  }, 60_000);
});
