import { Pressable, Text, useTheme } from '@fibermax/design-system';
import { StyleSheet, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { DemoSettings } from './DemoSettings.component';
import { ThemeSettings } from './ThemeSettings.component';
import { PlanSettings } from './PlanSettings.component';
import { useSettingsSheet } from './useSettingsSheet.hook';
import { settingsPaint, sheetGeometry } from './settings.styles';
import type { SettingsPaint } from './settings.styles';
import { SignOut } from './SignOut.component';
import { SheetHeader } from './SheetHeader.component';

const SHEET_OVERHANG = 60;
const LINED_AFTER = 2;
const GLASS_STOP = 240;

function sheetFill(paint: SettingsPaint) {
  return {
    backgroundImage: `linear-gradient(180deg, ${paint.sheetTop}, ${paint.sheetMid} ${GLASS_STOP}px, ${paint.sheetBottom})`,
  };
}

function Footer() {
  return (
    <View style={{ paddingTop: 22, paddingHorizontal: 30 }}>
      <Text variant="finePrint" color="mute" align="center">
        Fibre figures are estimates. Not medical advice.
      </Text>
    </View>
  );
}

type SheetBodyProps = { lined: SharedValue<number>; closeThen: (next: () => void) => void };

function SheetBody({ lined, closeThen }: SheetBodyProps) {
  const onScroll = useAnimatedScrollHandler((event) => {
    lined.set(event.contentOffset.y > LINED_AFTER ? 1 : 0);
  });
  return (
    <Animated.ScrollView
      onScroll={onScroll}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: 2,
        paddingHorizontal: 16,
        paddingBottom: sheetGeometry.bodyBottom,
      }}
    >
      <PlanSettings />
      <ThemeSettings />
      <DemoSettings closeThen={closeThen} />
      <SignOut closeThen={closeThen} />
      <Footer />
    </Animated.ScrollView>
  );
}

export function SettingsScreen() {
  const theme = useTheme();
  const paint = settingsPaint(theme);
  const sheet = useSettingsSheet();
  const lined = useSharedValue(0);
  return (
    <View testID="settings-screen" style={StyleSheet.absoluteFill}>
      <Animated.View
        style={[StyleSheet.absoluteFill, { backgroundColor: paint.dim }, sheet.backdropStyle]}
      >
        <Pressable
          feedback="none"
          accessibilityLabel="Close settings"
          onPress={sheet.dismiss}
          style={{ flex: 1 }}
        />
      </Animated.View>
      <Animated.View
        testID="settings-sheet"
        accessibilityViewIsModal
        onAccessibilityEscape={sheet.dismiss}
        style={[
          {
            position: 'absolute',
            left: 0,
            right: 0,
            top: sheetGeometry.top,
            height: sheet.sheetHeight + SHEET_OVERHANG,
            borderTopLeftRadius: sheetGeometry.corner,
            borderTopRightRadius: sheetGeometry.corner,
            boxShadow: [
              { offsetX: 0, offsetY: 1, blurRadius: 0, inset: true, color: paint.sheetSheen },
              {
                offsetX: 0,
                offsetY: 0,
                blurRadius: 0,
                spreadDistance: 0.5,
                inset: true,
                color: paint.groupSheen,
              },
              { offsetX: 0, offsetY: -10, blurRadius: 44, color: paint.sheetShadow },
            ],
          },
          sheetFill(paint),
          sheet.sheetStyle,
        ]}
      >
        <GestureDetector gesture={sheet.gesture}>
          <View>
            <SheetHeader lined={lined} onClose={sheet.dismiss} />
          </View>
        </GestureDetector>
        <SheetBody lined={lined} closeThen={sheet.closeThen} />
      </Animated.View>
    </View>
  );
}
