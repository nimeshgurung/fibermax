import { useEffect, useImperativeHandle } from 'react';
import type { Ref } from 'react';
import { Image } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import Animated from 'react-native-reanimated';
import { useStickerLanding } from '../../motion';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { fixedColors, radius, withAlpha } from '../../tokens';
import { foodSwatch, initialOf, readableTextRole } from '../food-fibre';
import type { FoodFamily } from '../food-fibre';
import { STICKER_SHADOW_OPACITY, stickerMeasure } from './sticker.constants';
import type { StickerSize } from './sticker.constants';

export type StickerHandle = { land: () => void };

type StickerProps = {
  accessibilityLabel: string;
  source?: ImageSourcePropType;
  emoji?: string;
  family?: FoodFamily;
  size?: StickerSize;
  landOnMount?: boolean;
  ref?: Ref<StickerHandle>;
};

export function Sticker({
  accessibilityLabel,
  source,
  emoji,
  family = null,
  size = 'thumb',
  landOnMount = false,
  ref,
}: StickerProps) {
  const theme = useTheme();
  const { style, land } = useStickerLanding();
  const { dimension, dieCut } = stickerMeasure[size];
  const fill = foodSwatch(theme.family, family).chip;

  useImperativeHandle(ref, () => ({ land }), [land]);

  useEffect(() => {
    if (landOnMount) land();
  }, [land, landOnMount]);

  return (
    <Animated.View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={[
        {
          width: dimension,
          height: dimension,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: radius.full,
          borderWidth: dieCut,
          borderColor: fixedColors.white,
          backgroundColor: fill,
          boxShadow: [
            {
              offsetX: 0,
              offsetY: dieCut * 2,
              blurRadius: dieCut * 4,
              color: withAlpha(fixedColors.black, STICKER_SHADOW_OPACITY),
            },
          ],
        },
        style,
      ]}
    >
      {source ? (
        <Image
          source={source}
          style={{ width: '100%', height: '100%', borderRadius: radius.full }}
        />
      ) : (
        <Text
          variant={size === 'large' ? 'largeTitle' : 'title3'}
          color={readableTextRole(fill, theme.color)}
          accessibilityElementsHidden
        >
          {emoji ?? initialOf(accessibilityLabel)}
        </Text>
      )}
    </Animated.View>
  );
}
