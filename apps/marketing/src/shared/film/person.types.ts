import type { ReactNode } from 'react';

type HairStyle = 'short' | 'long' | 'bun' | 'curly';

export type PersonLook = {
  skin: string;
  hair: string;
  top: string;
  bottom: string;
  hairStyle: HairStyle;
};

export type Point = { x: number; y: number };

export type Arm = { shoulder: number; elbow: number } | Point;

export type PersonPose = {
  armL: Arm;
  armR: Arm;
  eyes: 'open' | 'closed' | 'happy' | 'down';
  mouth: 'smile' | 'flat' | 'sad' | 'open' | 'grin';
  lookX: number;
  lean: number;
  sitting: boolean;
};

export type PersonProps = {
  x: number;
  y: number;
  scale: number;
  look: PersonLook;
  pose?: Partial<PersonPose>;
  holdL?: ReactNode;
  holdR?: ReactNode;
  flip?: boolean;
};
