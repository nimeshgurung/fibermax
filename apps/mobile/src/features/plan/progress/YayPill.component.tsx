import { StarMark, Text, radius, rewardStar } from '@fibermax/design-system';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { AnimatedStyle } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';
import { usePlanInk } from '../usePlanInk.hook';

const STAR = 13;
const FILL_SHARE = 0.2;
const RING_ALPHA = 0.3;

type YayPillProps = {
  label: string;
  inline?: boolean;
  popStyle?: AnimatedStyle<ViewStyle>;
};

export function YayPill({ label, inline = false, popStyle }: YayPillProps) {
  const ink = usePlanInk();
  return (
    <Animated.View
      style={[
        {
          alignSelf: 'flex-start',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 4,
          marginTop: inline ? 0 : 6,
          marginLeft: inline ? 4 : 0,
          paddingTop: 5,
          paddingBottom: 5,
          paddingLeft: 6,
          paddingRight: 9,
          borderRadius: radius.full,
          backgroundColor: ink.tinted(ink.brand, FILL_SHARE),
          boxShadow: [
            {
              offsetX: 0,
              offsetY: 0,
              blurRadius: 0,
              spreadDistance: 1,
              inset: true,
              color: ink.fade(ink.brand, RING_ALPHA),
            },
          ],
        },
        popStyle,
      ]}
    >
      <View>
        <StarMark size={STAR} colour={rewardStar} />
      </View>
      <Text variant="caption2" emphasized ink={ink.number} size={11.5} leading={11.5}>
        {label}
      </Text>
    </Animated.View>
  );
}
