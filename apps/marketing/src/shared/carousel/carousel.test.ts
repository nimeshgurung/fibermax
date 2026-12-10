import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import { describe, expect, it, vi } from 'vitest';
import { buildCarousel, type CarouselSpec } from '.';

const screen = vi.hoisted(() => ({ height: 1350 }));

vi.mock('remotion', async (load) => ({
  ...(await load<typeof Remotion>()),
  Img: (props: { src: string }) => createElement('img', { src: props.src }),
  useVideoConfig: () => ({ width: 1080, height: screen.height }),
}));

const spec: CarouselSpec = {
  id: 'test-carousel',
  title: 'Test carousel',
  palette: 'tidePool',
  slides: [
    { step: 'problem', headline: 'You need 30 g a day.', visual: { kind: 'meter', grams: 15 } },
    {
      step: 'fix',
      headline: 'Add beans.',
      visual: {
        kind: 'adds',
        items: [{ food: 'bean', family: 6, label: 'Half a tin of beans', grams: 7 }],
      },
    },
    {
      step: 'fix',
      headline: 'Swap the toast.',
      visual: {
        kind: 'swap',
        from: { food: 'oat', family: 3, label: 'White toast', grams: 2 },
        to: { food: 'oat', family: 3, label: 'Wholemeal', grams: 5 },
      },
    },
    { step: 'fix', headline: 'Go slowly.', visual: { kind: 'weeks', grams: [5, 10, 15] } },
    {
      step: 'fact',
      headline: 'Plants feed microbes.',
      visual: { kind: 'pairs', items: [{ food: 'oat', family: 3, label: 'Oats', grams: 0 }] },
    },
    { step: 'outcome', headline: 'Over 30 g.', line: 'Your microbes are fed.' },
  ],
};

const render = (height = 1350) => {
  screen.height = height;
  return buildCarousel(spec).map((Slide) => renderToStaticMarkup(createElement(Slide)));
};
const microbes = (markup: string) => markup.match(/<g transform="translate/g)?.length ?? 0;

describe('carousel slides', () => {
  it('renders every slide in order, then an end card', () => {
    const slides = render();
    expect(slides).toHaveLength(spec.slides.length + 1);
    spec.slides.forEach((slide, index) => {
      expect(slides[index]).toContain(slide.headline.replace(/(\d) g/, '$1 g'));
    });
    expect(slides.at(-1)).toContain('Feed your microbes.');
  });

  it('grows the microbe colony from the problem to the outcome', () => {
    const slides = render();
    expect(microbes(slides.at(-2) ?? '')).toBeGreaterThan(microbes(slides[0] ?? ''));
  });

  it('lays each slide out for both the 4:5 feed and the 9:16 screen', () => {
    const feed = render(1350);
    const tall = render(1920);
    tall.forEach((slide, index) => {
      expect(slide).not.toEqual(feed[index]);
    });
    expect(tall[0]).toContain(`top:${1920 - 290 - 540}px`);
    expect(feed[0]).toContain(`top:${1350 - 20 - 330}px`);
  });

  it('refuses copy longer than a glance', () => {
    const wordy: CarouselSpec = {
      ...spec,
      slides: [{ step: 'fix', headline: 'One two three four five six seven eight nine.' }],
    };
    const [Slide] = buildCarousel(wordy);
    expect(() => Slide && renderToStaticMarkup(createElement(Slide))).toThrow();
  });
});
