import { StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useTheme } from '../../theme';
import { screenGradient } from './screen.constants';

const GRADIENT_ID = 'fibermax-screen-gradient';
const FILL = '100%';

export function ScreenBackground() {
  const { color } = useTheme();
  return (
    <Svg style={StyleSheet.absoluteFill} width={FILL} height={FILL} pointerEvents="none">
      <Defs>
        <LinearGradient id={GRADIENT_ID} x1="0" y1="0" x2="0" y2="1">
          <Stop offset={0} stopColor={color[screenGradient.top]} />
          <Stop offset={screenGradient.bottomStop} stopColor={color[screenGradient.bottom]} />
        </LinearGradient>
      </Defs>
      <Rect width={FILL} height={FILL} fill={`url(#${GRADIENT_ID})`} />
    </Svg>
  );
}
