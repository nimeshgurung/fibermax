import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cancelRender, continueRender, delayRender, staticFile } from 'remotion';
import { createRig, type DrawRig, type RigImages } from './max-gl.utils';
import type { RigParams } from './max-rig.types';

let loading: Promise<RigImages> | undefined;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      resolve(image);
    };
    image.onerror = () => {
      reject(new Error(`Max rig could not load ${src}`));
    };
    image.src = src;
  });
}

function loadRigImages(): Promise<RigImages> {
  loading ??= Promise.all([
    loadImage(staticFile('max-rig/poses.webp')),
    loadImage(staticFile('max-rig/views.webp')),
  ]).then(([poses, views]) => ({ poses, views }));
  return loading;
}

export function useMaxRig(params: RigParams, scale: number) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<DrawRig | null>(null);
  const [handle] = useState(() => delayRender('Loading the Max rig'));
  const waitingRef = useRef(true);
  const [images, setImages] = useState<RigImages | null>(null);

  useEffect(() => {
    loadRigImages().then(setImages, cancelRender);
  }, []);

  useLayoutEffect(() => {
    if (!canvasRef.current || !images) return;
    drawRef.current = createRig(canvasRef.current, images, scale);
  }, [images, scale]);

  useLayoutEffect(() => {
    if (!drawRef.current) return;
    drawRef.current(params);
    if (!waitingRef.current) return;
    waitingRef.current = false;
    continueRender(handle);
  }, [params, images, scale, handle]);

  return canvasRef;
}
