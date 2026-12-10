import { useState } from 'react';
import { View } from 'react-native';
import Svg from 'react-native-svg';
import { useTheme } from '../../theme';
import { iconThemeColors } from './icon-paint.utils';
import type { IconProps } from './icon-props.types';
import { iconAccessibility, iconLayout, iconShapeKey } from './icon.utils';
import { IconShapeView } from './IconShapeView.component';

export function Icon(props: IconProps) {
  const theme = useTheme();
  const [today] = useState(() => new Date());
  const { dimension, color, viewBox, strokeScale, shapes } = iconLayout(props);
  const colors = iconThemeColors(
    props.ink ?? theme.color[color],
    props.deepInk ?? theme.color.deep,
    theme.color.onPrimary,
  );
  const date = props.date ?? today;
  return (
    <View
      {...iconAccessibility(props.accessibilityLabel)}
      pointerEvents="none"
      style={{ width: dimension, height: dimension }}
    >
      <Svg width={dimension} height={dimension} viewBox={viewBox}>
        {shapes.map((shape) => (
          <IconShapeView
            key={iconShapeKey(shape)}
            shape={shape}
            colors={colors}
            strokeScale={strokeScale}
            date={date}
          />
        ))}
      </Svg>
    </View>
  );
}
