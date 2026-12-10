import { fixedColors } from '@fibermax/design-system';
import Svg, { Path } from 'react-native-svg';

export function MicGlyph() {
  return (
    <Svg width={21} height={21} viewBox="0 0 24 24" fill="none">
      <Path
        d="M7 7.5A5 5 0 0 1 14.11 2.97A2 2 0 0 0 14.3 6.2A2.1 2.1 0 0 0 17 9V10A5 5 0 0 1 7 10z"
        fill={fixedColors.white}
      />
      <Path
        d="M4.6 11.5a7.4 7.4 0 0 0 14.8 0M12 19v2"
        stroke={fixedColors.white}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
