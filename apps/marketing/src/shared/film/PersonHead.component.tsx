import { hsl, withAlpha } from '@fibermax/design-system/tokens';
import type { PersonLook, PersonPose } from './person.types';

const HEAD_Y = -470;
const R = 78;
const blush = withAlpha(hsl(8, 72, 70), 0.35);

function Hair({ look, back }: { look: PersonLook; back: boolean }) {
  const { hair, hairStyle } = look;
  if (back) {
    if (hairStyle === 'long')
      return <rect x={-88} y={HEAD_Y - 40} width={176} height={150} rx={60} fill={hair} />;
    if (hairStyle === 'bun') return <circle cx={0} cy={HEAD_Y - R - 18} r={36} fill={hair} />;
    return null;
  }
  if (hairStyle === 'curly') {
    return (
      <g fill={hair}>
        {[-62, -34, -4, 28, 58].map((x) => (
          <circle key={x} cx={x} cy={HEAD_Y - 56 + Math.abs(x) * 0.35} r={30} />
        ))}
      </g>
    );
  }
  const fringe = hairStyle === 'short' ? 18 : 6;
  return (
    <path
      d={`M${-R - 4} ${HEAD_Y + 4} C${-R} ${HEAD_Y - 100} ${R} ${HEAD_Y - 100} ${R + 4} ${HEAD_Y + 4} C${R - 10} ${HEAD_Y - 30} 20 ${HEAD_Y - 40 + fringe} -10 ${HEAD_Y - 34} C-40 ${HEAD_Y - 30} ${-R + 6} ${HEAD_Y - 20} ${-R - 4} ${HEAD_Y + 4}Z`}
      fill={hair}
    />
  );
}

function Eyes({ pose, ink }: { pose: PersonPose; ink: string }) {
  const x = pose.lookX;
  return (
    <g stroke={ink} strokeWidth={6} strokeLinecap="round" fill="none">
      {[-28, 28].map((dx) => {
        const cx = dx + x;
        const cy = HEAD_Y - 4;
        if (pose.eyes === 'closed')
          return <path key={dx} d={`M${cx - 11} ${cy} Q${cx} ${cy + 7} ${cx + 11} ${cy}`} />;
        if (pose.eyes === 'happy')
          return (
            <path key={dx} d={`M${cx - 11} ${cy + 3} Q${cx} ${cy - 9} ${cx + 11} ${cy + 3}`} />
          );
        const dy = pose.eyes === 'down' ? 5 : 0;
        return <ellipse key={dx} cx={cx} cy={cy + dy} rx={7} ry={9} fill={ink} stroke="none" />;
      })}
    </g>
  );
}

const mouths: Record<PersonPose['mouth'], string> = {
  smile: 'M-20 28 Q0 44 20 28',
  grin: 'M-26 24 Q0 56 26 24 Z',
  flat: 'M-16 34 L16 34',
  sad: 'M-18 40 Q0 28 18 40',
  open: 'M-12 30 Q0 50 12 30 Q0 24 -12 30 Z',
};

export function PersonHead({
  look,
  pose,
  ink,
}: {
  look: PersonLook;
  pose: PersonPose;
  ink: string;
}) {
  const filled = pose.mouth === 'grin' || pose.mouth === 'open';
  return (
    <g>
      <Hair look={look} back />
      <rect x={-22} y={HEAD_Y + 50} width={44} height={60} rx={16} fill={look.skin} />
      <circle cx={0} cy={HEAD_Y} r={R} fill={look.skin} />
      <ellipse cx={-48 + pose.lookX} cy={HEAD_Y + 24} rx={14} ry={9} fill={blush} />
      <ellipse cx={48 + pose.lookX} cy={HEAD_Y + 24} rx={14} ry={9} fill={blush} />
      <Eyes pose={pose} ink={ink} />
      <path
        d={mouths[pose.mouth]}
        transform={`translate(${pose.lookX} ${HEAD_Y})`}
        fill={filled ? ink : 'none'}
        stroke={ink}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Hair look={look} back={false} />
    </g>
  );
}
