import { Circle, Path, Text as SvgText } from 'react-native-svg';
import { fontFamily } from '../../tokens';
import { iconPaintProps } from './icon-paint.utils';
import type { IconThemeColors } from './icon-paint.utils';
import type { IconShape } from './icon.types';
import { iconDateLabel } from './icon.utils';

type IconShapeViewProps = {
  shape: IconShape;
  colors: IconThemeColors;
  strokeScale: number;
  date: Date;
};

export function IconShapeView({ shape, colors, strokeScale, date }: IconShapeViewProps) {
  const paint = iconPaintProps(shape, colors, strokeScale);
  switch (shape.kind) {
    case 'path':
      return <Path {...paint} d={shape.d} />;
    case 'circle':
      return <Circle {...paint} cx={shape.cx} cy={shape.cy} r={shape.r} />;
    case 'date':
      return (
        <SvgText
          {...paint}
          transform={`translate(${shape.x} ${shape.y})`}
          fontSize={shape.fontSize}
          fontFamily={fontFamily[shape.weight]}
          textAnchor="middle"
        >
          {iconDateLabel(shape.part, date)}
        </SvgText>
      );
  }
}
