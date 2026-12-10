import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Modal, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { springConfig, usePrefersReducedMotion } from '../../motion';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import { cornerCurve, radius, space } from '../../tokens';
import { surfaceShadow } from '../surface-shadow';
import { popoverGeometry, popoverPlacement } from './popover.utils';
import type { PopoverAnchor, PopoverPlacement, PopoverSide } from './popover.utils';

export type PopoverProps = {
  anchor: PopoverAnchor | null;
  onDismiss: () => void;
  children: ReactNode;
  dismissLabel?: string;
  preferredSide?: PopoverSide;
};

const HIDDEN_SCALE = 0.85;
const ARROW_HALF = popoverGeometry.arrowSize / 2;

function PopoverArrow({ placement, height }: { placement: PopoverPlacement; height: number }) {
  const { color } = useTheme();
  const above = placement.side === 'above';
  return (
    <View
      style={{
        position: 'absolute',
        left: placement.arrowX - ARROW_HALF,
        top: above ? height - ARROW_HALF : -ARROW_HALF,
        width: popoverGeometry.arrowSize,
        height: popoverGeometry.arrowSize,
        borderRadius: radius.xs,
        backgroundColor: color.surfaceOverlay,
        transform: [{ rotate: '45deg' }],
      }}
    />
  );
}

function usePopoverAppearance(measured: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const appear = useSharedValue(0);
  useEffect(() => {
    if (measured) appear.set(withSpring(1, springConfig('bouncy', { reduceMotion })));
  }, [appear, measured, reduceMotion]);
  return useAnimatedStyle(() => ({
    opacity: Math.min(1, appear.get()),
    transform: [{ scale: HIDDEN_SCALE + (1 - HIDDEN_SCALE) * appear.get() }],
  }));
}

function PopoverBubble({ anchor, onDismiss, children, preferredSide }: PopoverProps) {
  const theme = useTheme();
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [height, setHeight] = useState(0);
  const appearance = usePopoverAppearance(height > 0);
  if (!anchor) return null;
  const placement = popoverPlacement(
    anchor,
    height,
    { ...window, safeTop: insets.top, safeBottom: insets.bottom },
    preferredSide,
  );
  return (
    <Animated.View
      accessibilityViewIsModal
      onAccessibilityEscape={onDismiss}
      onLayout={(event) => {
        setHeight(event.nativeEvent.layout.height);
      }}
      style={[
        {
          position: 'absolute',
          top: placement.top,
          left: placement.left,
          width: placement.width,
          paddingHorizontal: space.lg,
          paddingVertical: space.md,
          gap: space.xs,
          borderRadius: radius.xl,
          borderCurve: cornerCurve,
          backgroundColor: theme.color.surfaceOverlay,
          boxShadow: surfaceShadow('modal', theme),
          transformOrigin: [placement.arrowX, placement.side === 'above' ? height : 0, 0],
        },
        appearance,
      ]}
    >
      <PopoverArrow placement={placement} height={height} />
      {children}
    </Animated.View>
  );
}

export function Popover(props: PopoverProps) {
  const { anchor, onDismiss, dismissLabel = 'Dismiss' } = props;
  return (
    <Modal
      visible={anchor !== null}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onDismiss}
    >
      <Pressable
        feedback="none"
        accessibilityLabel={dismissLabel}
        onPress={onDismiss}
        style={StyleSheet.absoluteFill}
      />
      <PopoverBubble {...props} />
    </Modal>
  );
}
