import type { ReactNode } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pressable, Text } from '../../primitives';
import { useTheme } from '../../theme';
import { cornerCurve, layout, radius, size, space } from '../../tokens';
import { surfaceShadow } from '../surface-shadow';
import { SheetCloseButton } from './SheetCloseButton.component';
import { SheetGrabber } from './SheetGrabber.component';
import { useModalSheet } from './useModalSheet.hook';

export type ModalSheetProps = {
  visible: boolean;
  onDismiss: () => void;
  title: string;
  children: ReactNode;
  closeLabel?: string;
};

function ModalSheetBody({ children }: { children: ReactNode }) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollOffset(scrollRef);
  const dividerStyle = useAnimatedStyle(() => ({ opacity: scrollOffset.get() > 0 ? 1 : 0 }));
  return (
    <>
      <Animated.View
        style={[{ height: size.hairline, backgroundColor: color.outline }, dividerStyle]}
      />
      <Animated.ScrollView
        ref={scrollRef}
        contentContainerStyle={{
          paddingHorizontal: space.lg,
          paddingBottom: insets.bottom + space.xxl,
          gap: space.xs,
        }}
      >
        {children}
      </Animated.ScrollView>
    </>
  );
}

export function ModalSheet({
  visible,
  onDismiss,
  title,
  children,
  closeLabel = 'Close',
}: ModalSheetProps) {
  const theme = useTheme();
  const sheet = useModalSheet({ visible, onDismiss });

  return (
    <Modal
      visible={sheet.mounted}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={sheet.dismiss}
    >
      <GestureHandlerRootView style={styles.fill}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: theme.color.scrim },
            sheet.backdropStyle,
          ]}
        >
          <Pressable
            feedback="none"
            accessibilityLabel={closeLabel}
            onPress={sheet.dismiss}
            style={styles.fill}
          />
        </Animated.View>
        <Animated.View
          accessibilityViewIsModal
          onAccessibilityEscape={sheet.dismiss}
          style={[
            styles.sheet,
            {
              height: sheet.sheetHeight,
              borderTopLeftRadius: radius.xxl,
              borderTopRightRadius: radius.xxl,
              borderCurve: cornerCurve,
              backgroundColor: theme.color.surface,
              boxShadow: surfaceShadow('modal', theme),
            },
            sheet.sheetStyle,
          ]}
        >
          <GestureDetector gesture={sheet.gesture}>
            <View style={{ paddingHorizontal: layout.screenGutter, paddingBottom: space.md }}>
              <SheetGrabber />
              <View style={styles.titleRow}>
                <View style={styles.title}>
                  <Text variant="largeTitle">{title}</Text>
                </View>
                <SheetCloseButton label={closeLabel} onPress={sheet.dismiss} />
              </View>
            </View>
          </GestureDetector>
          <ModalSheetBody>{children}</ModalSheetBody>
        </Animated.View>
      </GestureHandlerRootView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  title: { flex: 1 },
});
