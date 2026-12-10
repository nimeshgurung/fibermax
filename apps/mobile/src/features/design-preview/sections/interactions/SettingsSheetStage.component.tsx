import {
  Pressable,
  Text,
  layout,
  radius,
  space,
  useDismissDrag,
  useTheme,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DemoButton, Grabber } from './DemoControls.component';

type SettingsSheetStageProps = {
  onClosed: () => void;
};

export function SettingsSheetStage({ onClosed }: SettingsSheetStageProps) {
  const { color } = useTheme();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const sheetHeight = height - insets.top - space.md;
  const { gesture, sheetStyle, backdropStyle, present, dismiss } = useDismissDrag({
    sheetHeight,
    onDismiss: onClosed,
  });

  useEffect(() => {
    present();
  }, [present]);

  return (
    <View style={{ flex: 1 }}>
      <Animated.View
        style={[StyleSheet.absoluteFill, { backgroundColor: color.scrim }, backdropStyle]}
      >
        <Pressable
          feedback="none"
          accessibilityLabel="Close settings"
          onPress={dismiss}
          style={{ flex: 1 }}
        />
      </Animated.View>
      <GestureDetector gesture={gesture}>
        <Animated.View
          style={[
            {
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: sheetHeight,
              paddingHorizontal: layout.screenGutter,
              paddingBottom: insets.bottom,
              gap: space.lg,
              borderTopLeftRadius: radius.xl,
              borderTopRightRadius: radius.xl,
              borderCurve: 'continuous',
              backgroundColor: color.surface,
            },
            sheetStyle,
          ]}
        >
          <Grabber />
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <Text variant="title2">Settings sheet</Text>
            <DemoButton label="Done" onPress={dismiss} />
          </View>
          <Text variant="subheadline" color="textMuted">
            Flick it down or drag it past 180 pt to close. Anything shorter springs back, and
            pulling up only gives a little.
          </Text>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}
