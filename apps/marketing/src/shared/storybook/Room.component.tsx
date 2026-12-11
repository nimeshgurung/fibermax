import type { ReactNode } from 'react';
import { AbsoluteFill, Img, OffthreadVideo, staticFile } from 'remotion';
import { videoFormat } from '../format';
import { useSceneLayer } from './scene-layer.context';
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

function roomTop(view: View): number {
  return videoFormat.height / 2 - view.y * view.zoom;
}

function placed(left: number, top: number, zoom: number): string {
  return `translate(${left}px, ${top}px) scale(${zoom})`;
}

function seenFrom(anchor: View, view: View): string {
  const zoom = view.zoom / anchor.zoom;
  return placed(
    roomLeft(view) - zoom * roomLeft(anchor),
    roomTop(view) - zoom * roomTop(anchor),
    zoom,
  );
}

const pinned = { position: 'absolute', left: 0, top: 0, transformOrigin: '0 0' } as const;

function World({
  view,
  hidden = false,
  children,
}: {
  view: View;
  hidden?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        ...pinned,
        width: ROOM.width,
        height: ROOM.height,
        transform: placed(roomLeft(view), roomTop(view), view.zoom),
        visibility: hidden ? 'hidden' : 'visible',
      }}
    >
      {children}
    </div>
  );
}

function Backdrop({ back }: { back: Art }) {
  return (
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
  );
}

export function Room({ view, back, wall, children }: RoomProps) {
  const layer = useSceneLayer();
  if (layer.mode === 'probe') {
    layer.probe.view ??= view;
    return null;
  }
  const clip = layer.mode === 'clip' ? layer : null;
  return (
    <AbsoluteFill style={{ background: wall, visibility: 'visible' }}>
      <World view={layer.mode === 'plate' ? layer.anchor : view}>
        <Backdrop back={back} />
        {clip ? null : children}
      </World>
      {clip ? (
        <>
          <OffthreadVideo
            src={staticFile(clip.src)}
            muted
            playbackRate={clip.rate}
            style={{
              ...pinned,
              width: videoFormat.width,
              height: videoFormat.height,
              transform: seenFrom(clip.anchor, view),
            }}
          />
          <World view={view} hidden>
            {children}
          </World>
        </>
      ) : null}
    </AbsoluteFill>
  );
}
