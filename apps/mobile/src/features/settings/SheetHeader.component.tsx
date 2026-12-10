import {
  Pressable,
  Text,
  fixedColors,
  pressScale,
  timingConfig,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { settingsPaint, sheetGeometry } from './settings.styles';

type SheetHeaderProps = {
  lined: SharedValue<number>;
  onClose: () => void;
};

const PRESS_LENGTH = 300;
const GLYPH = 15;
const GLYPH_UNIT = GLYPH / 24;
const STROKE = 3 * GLYPH_UNIT;
const ARM = 14 * Math.SQRT2 * GLYPH_UNIT + STROKE;

function CrossGlyph() {
  const { color } = useTheme();
  const arm = (turn: string) => (
    <View
      style={{
        position: 'absolute',
        width: ARM,
        height: STROKE,
        borderRadius: STROKE / 2,
        backgroundColor: color.ink,
        transform: [{ rotate: turn }],
      }}
    />
  );
  return (
    <View style={{ width: GLYPH, height: GLYPH, alignItems: 'center', justifyContent: 'center' }}>
      {arm('45deg')}
      {arm('-45deg')}
    </View>
  );
}

function CloseButton({ onClose }: { onClose: () => void }) {
  const theme = useTheme();
  const paint = settingsPaint(theme);
  const press = useSharedValue(1);
  const pressStyle = useAnimatedStyle(() => ({ transform: [{ scale: press.get() }] }));
  const squeeze = (down: boolean) => {
    press.set(
      withTiming(down ? pressScale.icon : 1, timingConfig(PRESS_LENGTH, { easing: 'bounce' })),
    );
  };
  return (
    <Pressable
      feedback="none"
      accessibilityLabel="Close settings"
      onPressIn={() => {
        squeeze(true);
      }}
      onPressOut={() => {
        squeeze(false);
      }}
      onPress={onClose}
    >
      <Animated.View
        style={[
          {
            width: sheetGeometry.closeSize,
            height: sheetGeometry.closeSize,
            borderRadius: sheetGeometry.closeSize / 2,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: paint.closeFill,
            boxShadow: [
              { offsetX: 0, offsetY: 1, blurRadius: 0, inset: true, color: paint.groupSheen },
              {
                offsetX: 0,
                offsetY: 0,
                blurRadius: 0,
                spreadDistance: 0.5,
                inset: true,
                color: withAlpha(fixedColors.white, 0.7),
              },
              { offsetX: 0, offsetY: 3, blurRadius: 10, color: paint.softShadow },
            ],
          },
          pressStyle,
        ]}
      >
        <CrossGlyph />
      </Animated.View>
    </Pressable>
  );
}

export function SheetHeader({ lined, onClose }: SheetHeaderProps) {
  const theme = useTheme();
  const paint = settingsPaint(theme);
  const lineTiming = timingConfig('standard', { easing: 'cssEase' });
  const lineStyle = useAnimatedStyle(() => ({
    opacity: withTiming(lined.get(), lineTiming),
  }));
  return (
    <View style={{ paddingTop: 7, paddingHorizontal: 20, paddingBottom: 12, zIndex: 1 }}>
      <View
        style={{
          alignSelf: 'center',
          width: sheetGeometry.handleWidth,
          height: sheetGeometry.handleHeight,
          marginBottom: 9,
          borderRadius: 3,
          backgroundColor: paint.handle,
        }}
      />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <Text variant="sheetTitle">Settings</Text>
        <CloseButton onClose={onClose} />
      </View>
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: -0.5,
            height: 0.5,
            backgroundColor: paint.hairline,
          },
          lineStyle,
        ]}
      />
    </View>
  );
}
