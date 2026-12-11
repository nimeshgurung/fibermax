import { useTheme } from '@fibermax/design-system';
import { router } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';
import { HeaderButton } from '@/shared/header';

const GEAR = 21;
const GEAR_STROKE = 2.1;
const GEAR_OUTLINE =
  'M12 2.8l1.7 1.6 2.3-.4.9 2.2 2.2.9-.4 2.3 1.6 1.7-1.6 1.7.4 2.3-2.2.9-.9 2.2-2.3-.4L12 21.2l-1.7-1.6-2.3.4-.9-2.2-2.2-.9.4-2.3L3.7 12l1.6-1.7-.4-2.3 2.2-.9.9-2.2 2.3.4z';

export function SettingsButton() {
  const { color } = useTheme();
  return (
    <HeaderButton
      label="Settings"
      onPress={() => {
        router.push('/settings');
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
    </HeaderButton>
  );
}
