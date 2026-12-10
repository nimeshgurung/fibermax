import type { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import { videoFormat } from '../format';
import { handheld, stagePlace, type Shot } from './shot.utils';

type StageProps = { shot: Shot; frame: number; shake?: number; children: ReactNode };

const OVERSCAN = 1.03;

export function Stage({ shot, frame, shake = 0, children }: StageProps) {
  const { width, height } = videoFormat;
  const hand = handheld(frame, shake);
  const place = stagePlace(shot);
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${hand.x}px, ${hand.y}px) rotate(${hand.roll}deg) scale(${OVERSCAN})`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width,
          height,
          transformOrigin: '0 0',
          transform: `translate(${place.x}px, ${place.y}px) scale(${shot.zoom})`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
}
