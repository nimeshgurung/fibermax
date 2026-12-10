import { Text, layout, radius, space, useSheetDrag, useTheme } from '@fibermax/design-system';
import { useMemo, useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DemoButton, Grabber } from './DemoControls.component';

const PEEK_SHARE = 0.4;
const TUCK_VISIBLE = 150;
const RESTING_DETENTS = ['Full', 'Peek'] as const;
const BUSY_DETENTS = ['Tuck'] as const;

type TodaySheetStageProps = {
  onClose: () => void;
};

function useTodayDetents(busy: boolean) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return useMemo(() => {
    const full = insets.top + space.sm;
    const peek = Math.round(height * PEEK_SHARE);
    const tuck = height - TUCK_VISIBLE;
    return busy ? [tuck] : [full, peek];
  }, [busy, height, insets.top]);
}

export function TodaySheetStage({ onClose }: TodaySheetStageProps) {
  const { color } = useTheme();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [busy, setBusy] = useState(false);
  const [detent, setDetent] = useState<string>('Peek');
  const snapPoints = useTodayDetents(busy);
  const names = busy ? BUSY_DETENTS : RESTING_DETENTS;
  const sheet = useSheetDrag({
    snapPoints,
    initialIndex: 1,
    onSnap: (index) => {
      setDetent(names[index] ?? '');
    },
  });
  const snapTo = (index: number) => {
    sheet.snapTo(index);
    setDetent(names[index] ?? '');
  };
  const toggleBusy = () => {
    setBusy((current) => !current);
    setDetent(busy ? 'Peek' : 'Tuck');
  };

  return (
    <View style={{ flex: 1, backgroundColor: color.backgroundDeep }}>
      <View
        style={{
          paddingTop: insets.top + space.xl,
          paddingHorizontal: layout.screenGutter,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <DemoButton label="Busy" selected={busy} onPress={toggleBusy} />
        <DemoButton label="Done" onPress={onClose} />
      </View>
      <GestureDetector gesture={sheet.gesture}>
        <Animated.View
          style={[
            {
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height,
              paddingHorizontal: layout.screenGutter,
              gap: space.lg,
              borderTopLeftRadius: radius.xl,
              borderTopRightRadius: radius.xl,
              borderCurve: 'continuous',
              backgroundColor: color.surface,
            },
            sheet.animatedStyle,
          ]}
        >
          <Grabber />
          <Text variant="title2">{`Today sheet: ${detent}`}</Text>
          <Text variant="subheadline" color="textMuted">
            Drag it, fling it, or pull past the ends to feel the rubber band. Busy, at the top,
            tucks it away.
          </Text>
          <View style={{ flexDirection: 'row', gap: space.sm }}>
            {busy
              ? null
              : RESTING_DETENTS.map((name, index) => (
                  <DemoButton
                    key={name}
                    label={name}
                    selected={detent === name}
                    onPress={() => {
                      snapTo(index);
                    }}
                  />
                ))}
          </View>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}
