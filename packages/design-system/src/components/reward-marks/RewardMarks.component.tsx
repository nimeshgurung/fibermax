import Svg, { Path } from 'react-native-svg';

type MarkProps = {
  size: number;
  colour: string;
  strokeWidth?: number;
};

const STAR = 'M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z';
const PLAN_TICK = 'M5.5 12.5l4.2 4.2 8.8-9.4';
const SET_TICK = 'M5 12.5l4.5 4.5L19 7.5';
const CHEVRON = 'M9.5 6l6 6-6 6';

export function StarMark({ size, colour }: MarkProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" pointerEvents="none">
      <Path d={STAR} fill={colour} />
    </Svg>
  );
}

function StrokeMark({
  d,
  size,
  colour,
  strokeWidth,
}: MarkProps & { d: string; strokeWidth: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" pointerEvents="none">
      <Path
        d={d}
        fill="none"
        stroke={colour}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function TickMark({
  size,
  colour,
  strokeWidth = 3.4,
  variant = 'plan',
}: MarkProps & { variant?: 'plan' | 'set' }) {
  return (
    <StrokeMark
      d={variant === 'plan' ? PLAN_TICK : SET_TICK}
      size={size}
      colour={colour}
      strokeWidth={strokeWidth}
    />
  );
}

export function ChevronMark({ size, colour, strokeWidth = 3 }: MarkProps) {
  return <StrokeMark d={CHEVRON} size={size} colour={colour} strokeWidth={strokeWidth} />;
}
