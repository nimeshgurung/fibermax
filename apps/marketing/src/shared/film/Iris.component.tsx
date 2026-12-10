import type { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';

type IrisProps = {
  open: number;
  at: { x: number; y: number };
  feather?: number;
  children: ReactNode;
};

const REACH = 1420;

export function Iris({ open, at, feather = 90, children }: IrisProps) {
  if (open <= 0) return null;
  if (open >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const radius = open ** 1.5 * REACH;
  const soft = Math.min(feather, radius * 0.5);
  const mask = `radial-gradient(circle at ${at.x}px ${at.y}px, black ${radius - soft}px, transparent ${radius}px)`;
  return <AbsoluteFill style={{ maskImage: mask, WebkitMaskImage: mask }}>{children}</AbsoluteFill>;
}
