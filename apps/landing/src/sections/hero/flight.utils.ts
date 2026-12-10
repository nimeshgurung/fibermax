import { clamp, easeInOut, lerp, smoothstep } from '../../shared/colony';

export type Rect = { x: number; y: number; w: number; h: number };
export type Point = { x: number; y: number };

export const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

function tween(
  ms: number,
  step: (t: number) => void,
  options: { ease?: (t: number) => number; still: boolean },
): Promise<void> {
  const ease = options.ease ?? ((t: number) => t);
  return new Promise((resolve) => {
    if (options.still) {
      step(1);
      resolve();
      return;
    }
    const start = performance.now();
    const frame = (now: number) => {
      const t = clamp((now - start) / ms);
      step(ease(t));
      if (t < 1) requestAnimationFrame(frame);
      else resolve();
    };
    frame(start);
  });
}

export function make(tag: string, className: string, text?: string): HTMLElement {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function beadPath(from: Rect, mouth: Point, t: number) {
  const x0 = from.x + from.w / 2;
  const y0 = from.y + from.h / 2;
  const cx = (x0 + mouth.x) / 2 + (x0 < mouth.x ? -30 : 30);
  const cy = Math.min(y0, mouth.y) - 90;
  const u = 1 - t;
  const shrink = smoothstep(0, 0.45, t);
  return {
    x: u * u * x0 + 2 * u * t * cx + t * t * mouth.x,
    y: u * u * y0 + 2 * u * t * cy + t * t * mouth.y,
    w: lerp(from.w, 24, shrink),
    h: lerp(from.h, 24, shrink),
    zoom: 1 - smoothstep(0.85, 1, t) * 0.5,
    labelOpacity: 1 - clamp(shrink * 1.8),
  };
}

type BeadFlight = {
  layer: HTMLElement;
  from: Rect;
  mouth: () => Point;
  label: string;
  colour: string;
  still: boolean;
};

export async function flyBead(flight: BeadFlight) {
  const bead = make('div', 'bead');
  const label = make('span', '', flight.label);
  bead.style.background = flight.colour;
  bead.append(label);
  flight.layer.append(bead);
  await tween(
    540,
    (t) => {
      const at = beadPath(flight.from, flight.mouth(), t);
      bead.style.width = `${at.w}px`;
      bead.style.height = `${at.h}px`;
      bead.style.transform = `translate(${at.x - at.w / 2}px,${at.y - at.h / 2}px) scale(${at.zoom})`;
      label.style.opacity = `${at.labelOpacity}`;
    },
    { ease: easeInOut, still: flight.still },
  );
  bead.remove();
}

type GainFlight = {
  layer: HTMLElement;
  text: string;
  from: Point;
  to: () => Rect;
  still: boolean;
};

export async function flyGain(flight: GainFlight) {
  const plus = make('div', 'plus', flight.text);
  flight.layer.append(plus);
  await tween(
    950,
    (t) => {
      const to = flight.to();
      const k = smoothstep(0.45, 1, t);
      const x = lerp(flight.from.x, to.x + to.w / 2 - 14, k);
      const y = lerp(flight.from.y - 26 * smoothstep(0, 0.4, t), to.y + 6, k);
      const zoom = lerp(0.4, 1, smoothstep(0, 0.18, t)) * lerp(1, 0.6, smoothstep(0.8, 1, t));
      plus.style.transform = `translate(${x}px,${y}px) scale(${zoom})`;
      plus.style.opacity = `${1 - smoothstep(0.88, 1, t)}`;
    },
    { still: flight.still },
  );
  plus.remove();
}
