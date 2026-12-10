import { Pressable, fixedColors, radius, useTheme, withAlpha } from '@fibermax/design-system';
import { router } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';

const DIAMETER = 40;
const GEAR = 21;
const GEAR_STROKE = 2.1;
const GEAR_OUTLINE =
  'M12 2.8l1.7 1.6 2.3-.4.9 2.2 2.2.9-.4 2.3 1.6 1.7-1.6 1.7.4 2.3-2.2.9-.9 2.2-2.3-.4L12 21.2l-1.7-1.6-2.3.4-.9-2.2-2.2-.9.4-2.3L3.7 12l1.6-1.7-.4-2.3 2.2-.9.9-2.2 2.3.4z';
const GLASS_FILL = 0.52;

function glassShadow(ink: string) {
  const white = fixedColors.white;
  return [
    { offsetX: 0, offsetY: 1, blurRadius: 0, color: withAlpha(white, 0.9), inset: true },
    { offsetX: 0, offsetY: -1, blurRadius: 0, color: withAlpha(white, 0.25), inset: true },
    {
      offsetX: 0,
      offsetY: 0,
      blurRadius: 0,
      spreadDistance: 0.5,
      color: withAlpha(white, 0.55),
      inset: true,
    },
    { offsetX: 0, offsetY: 12, blurRadius: 32, color: withAlpha(ink, 0.14) },
    { offsetX: 0, offsetY: 1, blurRadius: 3, color: withAlpha(ink, 0.08) },
  ];
}

export function SettingsButton() {
  const { color } = useTheme();
  return (
    <Pressable
      feedback="icon"
      accessibilityLabel="Settings"
      onPress={() => {
        router.push('/settings');
      }}
      style={{
        width: DIAMETER,
        height: DIAMETER,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        backgroundColor: withAlpha(fixedColors.white, GLASS_FILL),
        boxShadow: glassShadow(color.ink),
      }}
    >
      <Svg width={GEAR} height={GEAR} viewBox="0 0 24 24">
        <Path
          d={GEAR_OUTLINE}
          fill="none"
          stroke={color.ink}
          strokeWidth={GEAR_STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Circle cx={12} cy={12} r={3.2} fill="none" stroke={color.ink} strokeWidth={GEAR_STROKE} />
      </Svg>
    </Pressable>
  );
}
