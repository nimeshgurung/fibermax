import type { ReactNode } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import { cornerCurve, layout, radius, size, space } from '../../tokens';
import { surfaceShadow } from '../surface-shadow';
import { sheetBodyHeight } from './sheet.utils';
import { SheetGrabber } from './SheetGrabber.component';
import { useBottomSheet } from './useBottomSheet.hook';

export type BottomSheetProps = {
  snapPoints: readonly number[];
  detentLabels: readonly string[];
  accessibilityLabel: string;
  children: ReactNode;
  header?: ReactNode;
  initialIndex?: number;
  onSnap?: (index: number) => void;
  position?: SharedValue<number>;
  locked?: boolean;
};

export function BottomSheet({
  snapPoints,
  detentLabels,
  accessibilityLabel,
  children,
  header,
  initialIndex = 0,
  onSnap,
  position,
  locked = false,
}: BottomSheetProps) {
  const theme = useTheme();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { index, sheetGesture, sheetStyle, scrollGesture, scrollRef, scrollHandler, toggle, step } =
    useBottomSheet({ snapPoints, initialIndex, onSnap, position });
  const expanded = index === 0;

  return (
    <GestureDetector gesture={sheetGesture}>
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: sheetBodyHeight(height, snapPoints),
            borderTopLeftRadius: radius.xxl,
            borderTopRightRadius: radius.xxl,
            borderCurve: cornerCurve,
            backgroundColor: theme.color.surfaceRaised,
            boxShadow: surfaceShadow('sheet', theme),
            borderTopWidth: theme.scheme === 'dark' ? size.hairline : 0,
            borderColor: theme.color.outline,
          },
          sheetStyle,
          { pointerEvents: locked ? 'none' : 'auto' },
        ]}
      >
        <SheetGrabber
          label={accessibilityLabel}
          value={detentLabels[index]}
          onPress={toggle}
          onStep={step}
        />
        {header ? <View style={{ paddingHorizontal: layout.screenGutter }}>{header}</View> : null}
        <GestureDetector gesture={scrollGesture}>
          <Animated.ScrollView
            ref={scrollRef}
            onScroll={scrollHandler}
            scrollEnabled={expanded}
            showsVerticalScrollIndicator={expanded}
            bounces={false}
            overScrollMode="never"
            contentContainerStyle={{
              paddingHorizontal: layout.screenGutter,
              paddingTop: space.md,
              paddingBottom: insets.bottom + space.xxl,
              gap: space.md,
            }}
          >
            {children}
          </Animated.ScrollView>
        </GestureDetector>
      </Animated.View>
    </GestureDetector>
  );
}
