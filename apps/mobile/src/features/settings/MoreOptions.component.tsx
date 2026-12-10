import {
  Pressable,
  Text,
  timingConfig,
  usePrefersReducedMotion,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { RowIcon } from './RowIcon.component';
import { settingsPaint, sheetGeometry } from './settings.styles';
import { SettingsPanel } from './SettingsPanel.component';

const CHEVRON = 8;
const CHEVRON_STROKE = 2.2;
const CHEVRON_LIFT = 5;
const MARGIN_LENGTH = 300;

function useChevronMotion(open: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const turn = useSharedValue(open ? 1 : 0);
  const lift = useSharedValue(open ? 1 : 0);
  useEffect(() => {
    const target = Number(open);
    turn.set(withTiming(target, timingConfig('slide', { easing: 'turn', reduceMotion })));
    lift.set(withTiming(target, timingConfig(MARGIN_LENGTH, { easing: 'cssEase', reduceMotion })));
  }, [lift, open, reduceMotion, turn]);
  return useAnimatedStyle(() => ({
    marginTop: -CHEVRON_LIFT + CHEVRON_LIFT * 2 * lift.get(),
    transform: [{ rotate: `${45 + 180 * turn.get()}deg` }],
  }));
}

export function MoreOptions() {
  const theme = useTheme();
  const paint = settingsPaint(theme);
  const [open, setOpen] = useState(false);
  const chevronStyle = useChevronMotion(open);
  return (
    <SettingsPanel quiet>
      <Pressable
        feedback="none"
        accessibilityLabel="Prototype options, Design alternatives for this prototype, not part of the app"
        accessibilityState={{ expanded: open }}
        onPress={() => {
          setOpen(!open);
        }}
        style={({ pressed }) => [
          styles.row,
          pressed ? { backgroundColor: paint.rowPressed } : null,
        ]}
      >
        <RowIcon name="sliders" quiet />
        <View style={styles.text}>
          <Text variant="quietTitle">Prototype options</Text>
          <Text variant="quietDetail" color="mute">
            Design alternatives for this prototype, not part of the app
          </Text>
        </View>
        <Animated.View
          style={[
            {
              width: CHEVRON,
              height: CHEVRON,
              marginRight: 6,
              borderRightWidth: CHEVRON_STROKE,
              borderBottomWidth: CHEVRON_STROKE,
              borderColor: withAlpha(theme.color.ink, 0.3),
            },
            chevronStyle,
          ]}
        />
      </Pressable>
    </SettingsPanel>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: sheetGeometry.rowMinHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  text: { flex: 1, minWidth: 0, gap: 2 },
});
