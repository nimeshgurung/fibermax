import { useEffect, useRef, useState } from 'react';
import { Scene } from './scene.utils';
import type { SceneElements, SceneParts } from './scene.utils';

type PoseName = 'idle' | 'open' | 'joy' | 'tired';

type Registered = SceneElements &
  Record<PoseName, HTMLImageElement> & { brief: HTMLElement; cap: HTMLParagraphElement };

export type Bind = <Key extends keyof Registered>(
  name: Key,
) => (element: Registered[Key] | null) => void;

type Registry = { elements: Partial<Registered>; bind: Bind };

function createRegistry(): Registry {
  const elements: Partial<Registered> = {};
  const bind: Bind = (name) => (element) => {
    if (element) elements[name] = element;
    else Reflect.deleteProperty(elements, name);
  };
  return { elements, bind };
}

const BARE_WIDTH = 560;

function fit(hero: HTMLElement, stage: HTMLElement) {
  const width = document.documentElement.clientWidth || innerWidth;
  const height = hero.clientHeight || innerHeight;
  const bare = width <= BARE_WIDTH;
  hero.classList.toggle('bare', bare);
  const scale = bare
    ? Math.min(width / 390, height / 844)
    : Math.min(1, Math.max(0.4, (height - 28) / 860));
  stage.style.setProperty('--s', scale.toFixed(4));
}

const shown = (element: HTMLElement | undefined) =>
  element?.offsetParent && element.getBoundingClientRect().width > 2 ? [element] : [];

const REQUIRED = [
  'hero',
  'screen',
  'stage',
  'mascot',
  'body',
  'shadow',
  'gut',
  'garden',
  'bubble',
  'grams',
  'plants',
  'progress',
  'fly',
  'feed',
  'idle',
  'open',
  'joy',
  'tired',
] as const satisfies readonly (keyof Registered)[];

function collect(elements: Partial<Registered>): SceneParts | null {
  if (REQUIRED.some((name) => !elements[name])) return null;
  const found = elements as Registered;
  return {
    ...found,
    poses: { idle: found.idle, open: found.open, joy: found.joy, tired: found.tired },
    quiet: () => [...shown(elements.brief), ...shown(elements.cap)],
  };
}

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const darkScheme = () => matchMedia('(prefers-color-scheme: dark)').matches;

export function useScene() {
  const [registry] = useState(createRegistry);
  const [goal, setGoal] = useState(false);
  const actionsRef = useRef<{ feed: () => void; poke: () => void } | null>(null);

  useEffect(() => {
    const parts = collect(registry.elements);
    if (!parts) return undefined;
    fit(parts.hero, parts.stage);
    const scene = new Scene(parts, {
      still: reducedMotion(),
      dark: darkScheme,
      onGoal: () => {
        setGoal(true);
      },
    });
    actionsRef.current = {
      feed: () => {
        scene.feed();
      },
      poke: () => {
        scene.poke();
      },
    };
    scene.start();
    let timer = 0;
    const resize = () => {
      fit(parts.hero, parts.stage);
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        scene.layoutGarden();
      }, 120);
    };
    addEventListener('resize', resize);
    void document.fonts.ready.then(() => {
      scene.layoutGarden();
    });
    Object.assign(window, { fibermax: scene });
    return () => {
      removeEventListener('resize', resize);
      clearTimeout(timer);
      scene.stop();
    };
  }, [registry]);

  return {
    bind: registry.bind,
    goal,
    feed: () => {
      actionsRef.current?.feed();
    },
    poke: () => {
      actionsRef.current?.poke();
    },
  };
}
