import { choreography, usePrefersReducedMotion } from '@fibermax/design-system';
import { useRef, useState } from 'react';
import type { AskCard } from './ask-max.utils';
import { islandGeometry, useIslandShape } from './useIslandShape.hook';

type IslandMode = 'rest' | 'think' | 'card' | 'closing';

export type IslandLayer = { id: number; width: number; card: AskCard | null; entering: boolean };

function useIslandLayers(shape: ReturnType<typeof useIslandShape>, reduceMotion: boolean) {
  const [mode, setMode] = useState<IslandMode>('rest');
  const modeRef = useRef<IslandMode>('rest');
  const generationRef = useRef(0);
  const litRef = useRef(false);
  const enter = (next: IslandMode) => {
    modeRef.current = next;
    setMode(next);
  };
  const begin = (next: IslandMode) => {
    generationRef.current += 1;
    enter(next);
    const ticket = generationRef.current;
    return () => ticket !== generationRef.current;
  };
  const lightUp = () => {
    shape.reveal(true);
    litRef.current = true;
  };
  const darken = () => {
    shape.reveal(false);
    litRef.current = false;
  };
  const [layers, setLayers] = useState<{
    current: IslandLayer | null;
    outgoing: IslandLayer | null;
  }>({
    current: null,
    outgoing: null,
  });
  const currentRef = useRef<IslandLayer | null>(null);
  const nextIdRef = useRef(0);
  const measuredRef = useRef<{ id: number; resolve: (height: number) => void } | null>(null);
  const show = (card: AskCard | null, width: number, keep: boolean) =>
    new Promise<number>((resolve) => {
      nextIdRef.current += 1;
      const layer = { id: nextIdRef.current, width, card, entering: keep };
      measuredRef.current = { id: layer.id, resolve };
      const outgoing = keep ? currentRef.current : null;
      currentRef.current = layer;
      setLayers({ current: layer, outgoing });
    });
  const onMeasure = (id: number, height: number) => {
    if (measuredRef.current?.id !== id) return currentRef.current?.id === id;
    measuredRef.current.resolve(height);
    measuredRef.current = null;
    return false;
  };
  const dropOutgoing = () => {
    setLayers((now) => ({ ...now, outgoing: null }));
  };
  const clear = async () => {
    if (!litRef.current) return;
    darken();
    await new Promise((resolve) => setTimeout(resolve, reduceMotion ? 0 : choreography.contentOff));
  };
  const place = async (card: AskCard | null, width: number) => {
    await clear();
    return show(card, width, false);
  };
  return {
    mode,
    enter,
    begin,
    modeRef,
    layers,
    show,
    clear,
    place,
    lightUp,
    darken,
    onMeasure,
    dropOutgoing,
  };
}

export function useIsland() {
  const shape = useIslandShape();
  const reduceMotion = usePrefersReducedMotion();
  const base = useIslandLayers(shape, reduceMotion);
  const pause = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, reduceMotion ? 0 : ms));
  const { begin } = base;

  const think = async () => {
    const stale = begin('think');
    shape.show(true);
    shape.lift(false);
    await base.place(null, islandGeometry.think.w);
    if (stale()) return;
    const settled = shape.go(islandGeometry.think, 'islandThink');
    await pause(choreography.thinkReveal);
    if (stale()) return;
    base.lightUp();
    await settled;
  };

  const open = async (card: AskCard) => {
    const from = base.modeRef.current;
    const stale = begin('card');
    shape.show(true);
    shape.lift(true);
    await base.clear();
    if (stale()) return;
    const measured = base.show(card, islandGeometry.cardWidth, false);
    void shape.go({ w: islandGeometry.cardWidth }, 'islandOpen');
    const settled = pause(choreography.heightLag)
      .then(() => measured)
      .then((height) =>
        stale() ? undefined : shape.go({ h: height, r: islandGeometry.cardCorner }, 'islandOpen'),
      );
    await pause(from === 'card' ? choreography.cardRevealAgain : choreography.cardReveal);
    if (stale()) return;
    base.lightUp();
    await settled;
  };

  const morph = async (card: AskCard) => {
    if (base.modeRef.current !== 'card') return open(card);
    const stale = begin('card');
    const height = await base.show(card, islandGeometry.cardWidth, !reduceMotion);
    const settled = shape.go({ h: height, r: islandGeometry.cardCorner }, 'islandMorph');
    await pause(choreography.morphSettle);
    if (!stale()) base.dropOutgoing();
    await settled;
  };

  const close = async () => {
    if (base.modeRef.current === 'rest') return;
    const stale = begin('closing');
    base.darken();
    shape.lift(false);
    await shape.go(islandGeometry.rest, 'islandClose');
    if (stale()) return;
    base.enter('rest');
    shape.show(false);
  };

  const onMeasure = (id: number, height: number) => {
    const resized = base.onMeasure(id, height);
    if (resized && base.modeRef.current === 'card') void shape.go({ h: height }, 'islandMorph');
  };

  const { mode, layers } = base;
  const width = layers.current?.width ?? islandGeometry.cardWidth;
  return { width, mode, layers, shape, think, open, morph, close, onMeasure };
}

export type Island = ReturnType<typeof useIsland>;
