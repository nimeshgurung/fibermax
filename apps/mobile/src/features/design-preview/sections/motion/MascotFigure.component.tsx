import { radius, space, useTheme } from '@fibermax/design-system';
import type { useMascotMotion } from '@fibermax/design-system';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

export const MASCOT_BODY = 96;
const EYE = 10;
const SHADOW_HEIGHT = 10;

type MascotFigureProps = {
  motion: ReturnType<typeof useMascotMotion>;
};

export function MascotFigure({ motion }: MascotFigureProps) {
  const { color } = useTheme();
  return (
    <View style={{ alignItems: 'center', gap: space.xxs }}>
      <Animated.View
        style={[
          {
            width: MASCOT_BODY,
            height: MASCOT_BODY,
            borderRadius: radius.full,
            backgroundColor: color.primary,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: space.lg,
          },
          motion.style,
        ]}
      >
        {[0, 1].map((eye) => (
          <View
            key={eye}
            style={{ width: EYE, height: EYE, borderRadius: EYE / 2, backgroundColor: color.text }}
          />
        ))}
      </Animated.View>
      <Animated.View
        style={[
          {
            width: MASCOT_BODY * 0.7,
            height: SHADOW_HEIGHT,
            borderRadius: radius.full,
            backgroundColor: color.outline,
          },
          motion.shadowStyle,
        ]}
      />
    </View>
  );
}
