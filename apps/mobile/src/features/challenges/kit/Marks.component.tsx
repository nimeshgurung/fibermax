import Svg, { Path } from 'react-native-svg';

type MarkProps = { size: number; colour: string };

const PLUS = 'M12 5v14M5 12h14';
const BACK = 'M14.5 5.5L8 12l6.5 6.5';

function Stroke({ d, size, colour, width }: MarkProps & { d: string; width: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" pointerEvents="none">
      <Path
        d={d}
        fill="none"
        stroke={colour}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function PlusMark(props: MarkProps) {
  return <Stroke {...props} d={PLUS} width={3} />;
}

export function BackMark(props: MarkProps) {
  return <Stroke {...props} d={BACK} width={2.6} />;
}
