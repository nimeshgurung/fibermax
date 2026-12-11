import { useTheme, withAlpha } from '@fibermax/design-system';
import { View } from 'react-native';

const GLOW = { inset: -10, radius: 36, blur: 34, spread: 18, alpha: 0.86 } as const;

export function TextGlow() {
  const { color } = useTheme();
  const wash = withAlpha(color.background, GLOW.alpha);
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: GLOW.inset,
        bottom: GLOW.inset,
        left: GLOW.inset,
        right: GLOW.inset,
        borderRadius: GLOW.radius,
        backgroundColor: wash,
        boxShadow: [
          {
            offsetX: 0,
            offsetY: 0,
            blurRadius: GLOW.blur,
            spreadDistance: GLOW.spread,
            color: wash,
          },
        ],
      }}
    />
  );
}
