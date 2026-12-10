import { PersonHead } from './PersonHead.component';
import { armJoints, restPose, shoulderY } from './person.utils';
import type { Arm, PersonLook, PersonProps } from './person.types';
import type { ReactNode } from 'react';

const ARM_WIDTH = 34;

function Limb({
  arm,
  side,
  look,
  hold,
}: {
  arm: Arm;
  side: -1 | 1;
  look: PersonLook;
  hold?: ReactNode;
}) {
  const { start, elbow, hand } = armJoints(arm, side);
  return (
    <g>
      <path
        d={`M${start.x} ${start.y} L${elbow.x} ${elbow.y} L${hand.x} ${hand.y}`}
        fill="none"
        stroke={look.top}
        strokeWidth={ARM_WIDTH}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={hand.x} cy={hand.y} r={19} fill={look.skin} />
      {hold === undefined ? null : <g transform={`translate(${hand.x} ${hand.y})`}>{hold}</g>}
    </g>
  );
}

function Legs({ look }: { look: PersonLook }) {
  return (
    <g fill={look.bottom}>
      <rect x={-62} y={-210} width={56} height={214} rx={24} />
      <rect x={6} y={-210} width={56} height={214} rx={24} />
    </g>
  );
}

export function Person({ x, y, scale, look, pose, holdL, holdR, flip }: PersonProps) {
  const p = { ...restPose, ...pose };
  const ink = look.hair;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip === true ? -scale : scale} ${scale}) rotate(${p.lean} 0 -200)`}
    >
      {p.sitting ? null : <Legs look={look} />}
      <path
        d={`M-78 ${shoulderY + 6} Q-84 -230 -70 -196 L70 -196 Q84 -230 78 ${shoulderY + 6} Q0 ${shoulderY - 22} -78 ${shoulderY + 6}Z`}
        fill={look.top}
      />
      <PersonHead look={look} pose={p} ink={ink} />
      <Limb arm={p.armL} side={-1} look={look} hold={holdL} />
      <Limb arm={p.armR} side={1} look={look} hold={holdR} />
    </g>
  );
}
