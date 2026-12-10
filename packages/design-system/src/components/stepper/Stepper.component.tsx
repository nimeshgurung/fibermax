import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useBump } from '../../motion';
import { Numeral } from '../../primitives';
import { useTheme } from '../../theme';
import { radius, size, space } from '../../tokens';
import { StepButton } from './StepButton.component';
import {
  stepDirectionFor,
  steppedValue,
  stepperAccessibility,
  stepperLimits,
} from './stepper.utils';
import type { StepDirection } from './stepper.utils';

export type StepperProps = {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  accessibilityLabel: string;
  step?: number;
  unit?: string;
  spokenUnit?: string;
  disabled?: boolean;
};

const DIVIDER_HEIGHT = space.lg;
const DEFAULT_STEP = 1;

export function Stepper({ value, onChange, accessibilityLabel, ...options }: StepperProps) {
  const { color } = useTheme();
  const { style: bumpStyle, bump } = useBump();
  const range = { min: options.min, max: options.max, step: options.step ?? DEFAULT_STEP };
  const limits = stepperLimits(value, range, options.disabled);
  const spokenUnit = options.spokenUnit ?? options.unit;
  const move = (direction: StepDirection) => {
    const next = steppedValue(value, direction, range);
    if (next === value) return;
    onChange(next);
    bump();
  };
  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      {...stepperAccessibility(value, range, spokenUnit, options.disabled)}
      onAccessibilityAction={(event) => {
        move(stepDirectionFor(event.nativeEvent.actionName));
      }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}
    >
      <Animated.View style={bumpStyle}>
        <Numeral
          value={value}
          variant="title2"
          unit={options.unit}
          spokenUnit={spokenUnit}
          color={limits.valueColor}
        />
      </Animated.View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          overflow: 'hidden',
          borderRadius: radius.full,
          backgroundColor: color.surfaceVariant,
        }}
      >
        <StepButton
          icon="minus"
          enabled={limits.canDecrease}
          onPress={() => {
            move(-1);
          }}
        />
        <View
          style={{ width: size.border, height: DIVIDER_HEIGHT, backgroundColor: color.outline }}
        />
        <StepButton
          icon="plus"
          enabled={limits.canIncrease}
          onPress={() => {
            move(1);
          }}
        />
      </View>
    </View>
  );
}
