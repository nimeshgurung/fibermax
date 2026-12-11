import type { ReactNode } from 'react';
import { AbsoluteFill, Img } from 'remotion';
import { videoFormat } from '../format';
import type { Art } from './sprite.types';

export type View = { x: number; y: number; zoom: number };

type RoomProps = { view: View; back: Art; wall: string; children: ReactNode };

export const ROOM = { width: 1280, height: 1920 } as const;

const SEAM = 170;

export function viewBetween(from: View, to: View, amount: number): View {
  return {
    x: from.x + (to.x - from.x) * amount,
    y: from.y + (to.y - from.y) * amount,
    zoom: from.zoom + (to.zoom - from.zoom) * amount,
  };
}

export function floorView(zoom: number, x: number = ROOM.width / 2, sink = 0): View {
  return { x, y: ROOM.height - (videoFormat.height / 2 + sink) / zoom, zoom };
}

function roomLeft(view: View): number {
  const left = videoFormat.width / 2 - view.x * view.zoom;
  return Math.min(0, Math.max(videoFormat.width - ROOM.width * view.zoom, left));
}

export function Room({ view, back, wall, children }: RoomProps) {
  return (
    <AbsoluteFill style={{ background: wall }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: ROOM.width,
          height: ROOM.height,
          transformOrigin: '0 0',
          transform: `translate(${roomLeft(view)}px, ${videoFormat.height / 2 - view.y * view.zoom}px) scale(${view.zoom})`,
        }}
      >
        <Img
          src={back.src}
          style={{
            position: 'absolute',
            inset: 0,
            width: ROOM.width,
            height: ROOM.height,
            maskImage: `linear-gradient(transparent 0, black ${SEAM}px)`,
          }}
        />
        {children}
      </div>
    </AbsoluteFill>
  );
}
