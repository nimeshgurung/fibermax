import { View } from 'react-native';
import type { AccessibilityActionEvent } from 'react-native';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import { radius, size, space } from '../../tokens';
import type { DetentStep } from './sheet.utils';

const GRABBER_WIDTH = 36;
const GRABBER_HEIGHT = 5;

type SheetGrabberProps = {
  label?: string;
  value?: string;
  onPress?: () => void;
  onStep?: (step: DetentStep) => void;
};

const detentActions = [
  { name: 'increment', label: 'Expand' },
  { name: 'decrement', label: 'Collapse' },
] as const;

function GrabberBar() {
  const { color } = useTheme();
  return (
    <View
      style={{
        width: GRABBER_WIDTH,
        height: GRABBER_HEIGHT,
        borderRadius: radius.full,
        backgroundColor: color.textDisabled,
      }}
    />
  );
}

export function SheetGrabber({ label, value, onPress, onStep }: SheetGrabberProps) {
  if (!onPress) {
    return (
      <View style={{ alignItems: 'center', paddingVertical: space.xs }}>
        <GrabberBar />
      </View>
    );
  }
  const handleAction = (event: AccessibilityActionEvent) => {
    onStep?.(event.nativeEvent.actionName === 'increment' ? 'expand' : 'collapse');
  };
  return (
    <Pressable
      feedback="none"
      onPress={onPress}
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={value === undefined ? undefined : { text: value }}
      accessibilityActions={onStep ? detentActions : undefined}
      onAccessibilityAction={handleAction}
      style={{
        minHeight: size.touchTarget,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <GrabberBar />
    </Pressable>
  );
}
