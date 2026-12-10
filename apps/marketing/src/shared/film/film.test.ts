import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import { describe, expect, it, vi } from 'vitest';
import { Crowd, Dive, FoodRain, Person, Say, shown, skinTones, hairTones, setColors } from '.';

vi.mock('remotion', async (load) => ({
  ...(await load<typeof Remotion>()),
  Img: (props: { src: string }) => createElement('img', { src: props.src }),
}));

const html = (element: ReturnType<typeof createElement>) => renderToStaticMarkup(element);
const at = { x: 540, y: 1300 };
const outside = createElement('i', null, 'outside');
const inside = createElement('b', null, 'inside');

describe('film kit', () => {
  it('dives from the outside world into the gut and back', () => {
    expect(html(createElement(Dive, { progress: 0, at, outside, inside }))).not.toContain('inside');
    expect(html(createElement(Dive, { progress: 1, at, outside, inside }))).not.toContain(
      'outside',
    );
    const halfway = html(createElement(Dive, { progress: 0.5, at, outside, inside }));
    expect(halfway).toContain('outside');
    expect(halfway).toContain('circle(');
  });

  it('drops food from above until it lands, then lets it be eaten', () => {
    const drop = { food: 'bean' as const, family: 2, at: 10, x: 300, land: 900, gone: 60 };
    const render = (frame: number) =>
      html(createElement(FoodRain, { drops: [drop], frame, palette: 'tidePool', size: 100 }));
    expect(render(5)).toBe('');
    const top = Number(/top:([\d.]+)px/.exec(render(58))?.[1]);
    expect(Math.abs(top - 850)).toBeLessThan(2);
    expect(render(80)).toBe('');
  });

  it('lets new microbes arrive only on their cue', () => {
    const members = [
      { x: 100, y: 100, shape: 0, family: 0 },
      { x: 300, y: 300, shape: 1, family: 1, arrive: 40 },
    ];
    const count = (frame: number) =>
      (
        html(createElement(Crowd, { members, frame, mood: 1, palette: 'tidePool' })).match(
          /rotate\(/g,
        ) ?? []
      ).length;
    expect(count(20)).toBe(1);
    expect(count(80)).toBe(2);
  });

  it('shows a caption only inside its window and refuses long copy', () => {
    expect(shown(0, 10, 50)).toBe(0);
    expect(shown(30, 10, 50)).toBe(1);
    const say = (text: string) =>
      html(createElement(Say, { text, frame: 30, window: [10, 50], palette: 'tidePool' }));
    expect(say('Lunch for one.')).toContain('Lunch for one.');
    expect(() => say('One two three four five six seven eight nine.')).toThrow();
  });

  it('draws a person who can reach a point with either hand', () => {
    const look = {
      skin: skinTones[0] ?? '',
      hair: hairTones[0] ?? '',
      top: setColors('tidePool').cloth(0),
      bottom: setColors('tidePool').dark,
      hairStyle: 'bun' as const,
    };
    const held = createElement('rect', { id: 'held' });
    const markup = html(
      createElement(
        'svg',
        null,
        createElement(Person, {
          x: 0,
          y: 0,
          scale: 1,
          look,
          pose: { armR: { x: 40, y: -440 } },
          holdR: held,
        }),
      ),
    );
    const hand = /<g transform="translate\(([-\d.]+) ([-\d.]+)\)"><rect id="held"/.exec(markup);
    expect(Number(hand?.[1])).toBeCloseTo(40, 0);
    expect(Number(hand?.[2])).toBeCloseTo(-440, 0);
  });
});
