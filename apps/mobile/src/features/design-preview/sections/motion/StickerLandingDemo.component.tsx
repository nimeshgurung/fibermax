import { Text, radius, space, useStickerLanding, useTheme } from '@fibermax/design-system';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { DemoCard } from './DemoCard.component';

const STICKER = 92;
const DIE_CUT = 4;

export function StickerLandingDemo() {
  const { color } = useTheme();
  const { style, land } = useStickerLanding();
  return (
    <DemoCard
      title="Sticker lands"
      caption="Tipped back and oversized, it swings flat, dips under size, overshoots the tilt and settles at -7°. Reduced motion fades it in at rest."
      actions={[{ label: 'Land sticker', onPress: land }]}
    >
      <View style={{ alignItems: 'center', paddingVertical: space.xxl }}>
        <Animated.View
          style={[
            {
              width: STICKER,
              height: STICKER,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: radius.full,
              borderWidth: DIE_CUT,
              borderColor: color.surfaceRaised,
              backgroundColor: color.primary,
              boxShadow: [
                { offsetX: 0, offsetY: 2 * DIE_CUT, blurRadius: 4 * DIE_CUT, color: color.scrim },
              ],
            },
            style,
          ]}
        >
          <Text variant="headline" color="onPrimary">
            Oats
          </Text>
        </Animated.View>
      </View>
    </DemoCard>
  );
}
