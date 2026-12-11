import type { ReactNode } from 'react';
import { easeIn, span } from '../../shared/film';
import { bump, ROOM, Shadow, Sprite, sway } from '../../shared/storybook';
import { POUR_STREAM_END, props } from './art.data';

type Cues = { starts: number; lands: number };

type SoupPourProps = { frame: number; cues: Cues; spot: { x: number; y: number; scale: number } };

type Edges = { top: number; bottom: number; soft: number };

const FALL = 9;
const DROP = 1500;
const FEATHER = 160;

function Band({ edges, children }: { edges: Edges; children: ReactNode }) {
  const { top, bottom, soft } = edges;
  if (bottom <= top) return null;
  const fadeOut = Math.max(top, bottom - soft);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: ROOM.width,
        height: ROOM.height,
        maskImage: `linear-gradient(to bottom, transparent ${top - FEATHER}px, black ${top}px, black ${fadeOut}px, transparent ${bottom}px)`,
      }}
    >
      {children}
    </div>
  );
}

export function SoupPour({ frame, cues, spot }: SoupPourProps) {
  if (frame < cues.starts) return null;
  const { pour } = props;
  const height = pour.h * spot.scale;
  const top = spot.y - pour.ay * height;
  const brim = top + POUR_STREAM_END * height;
  const fall = span(frame, cues.lands - FALL, cues.lands, easeIn);
  const lift = (1 - fall) * DROP;
  const give = 0.08 * bump(frame, cues.lands, FALL);
  const poured = span(frame, cues.starts, cues.lands + 4, easeIn);
  return (
    <>
      <Shadow x={spot.x} y={spot.y - 8} width={pour.w * spot.scale * 0.8 * fall} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: ROOM.width,
          height: ROOM.height,
          clipPath: `inset(${brim - lift}px 0 0 0)`,
        }}
      >
        <Sprite art={pour} at={{ ...spot, y: spot.y - lift, sx: 1 + give, sy: 1 - give }} />
      </div>
      <Band
        edges={{
          top,
          bottom: top + poured * (brim - top),
          soft: FEATHER * (1 - poured),
        }}
      >
        <Sprite art={pour} at={{ ...spot, turn: 0.5 * sway(frame, 5) }} />
      </Band>
    </>
  );
}
