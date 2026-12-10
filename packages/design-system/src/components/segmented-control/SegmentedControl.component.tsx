import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { hapticForInteraction, playHaptic } from '../../interactions';
import { Pressable, Text } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, radius, space } from '../../tokens';
import { surfaceShadow } from '../surface-shadow';
import {
  segmentAccessibilityLabel,
  segmentHeightToken,
  segmentLabelColors,
  selectedSegmentIndex,
} from './segmented-control.utils';
import type { SegmentOption } from './segmented-control.utils';
import { useSegmentThumb } from './useSegmentThumb.hook';

export type SegmentedControlProps<Value extends string> = {
  options: readonly SegmentOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  accessibilityLabel: string;
  disabled?: boolean;
};

const TRACK_INSET = space.xxxs;

type SegmentLabelProps = {
  option: SegmentOption<string>;
  selected: boolean;
  disabled: boolean;
};

function SegmentLabel({ option, selected, disabled }: SegmentLabelProps) {
  const colors = segmentLabelColors(selected, disabled);
  return (
    <>
      <Text variant="subheadline" color={colors.label} align="center" emphasized={selected}>
        {option.label}
      </Text>
      {option.detail ? (
        <Text variant="caption1" color={colors.detail} align="center">
          {option.detail}
        </Text>
      ) : null}
    </>
  );
}

export function SegmentedControl<Value extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
  disabled = false,
}: SegmentedControlProps<Value>) {
  const theme = useTheme();
  const selectedIndex = selectedSegmentIndex(options, value);
  const thumb = useSegmentThumb(selectedIndex, options.length, TRACK_INSET);
  const segmentHeight = controlHeight[segmentHeightToken(options)];
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      onLayout={(event) => {
        thumb.measureTrack(event.nativeEvent.layout.width);
      }}
      style={{
        flexDirection: 'row',
        padding: TRACK_INSET,
        borderRadius: radius.full,
        backgroundColor: theme.color.surfaceVariant,
      }}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          { position: 'absolute', top: TRACK_INSET, bottom: TRACK_INSET, left: TRACK_INSET },
          thumb.slideStyle,
        ]}
      >
        <Animated.View
          style={[
            {
              flex: 1,
              borderRadius: radius.full,
              backgroundColor: theme.color.surfaceRaised,
              boxShadow: surfaceShadow('low', theme),
            },
            thumb.squeezeStyle,
          ]}
        />
      </Animated.View>
      {options.map((option, index) => {
        const selected = index === selectedIndex;
        return (
          <Pressable
            key={option.value}
            feedback="none"
            disabled={disabled}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected, selected }}
            accessibilityLabel={segmentAccessibilityLabel(option)}
            onPressIn={thumb.squeezeIn}
            onPressOut={thumb.squeezeOut}
            onPress={() => {
              if (selected) return;
              playHaptic(hapticForInteraction.selectionChange);
              onChange(option.value);
            }}
            style={{
              flex: 1,
              minHeight: segmentHeight,
              alignItems: 'center',
              justifyContent: 'center',
              paddingHorizontal: space.xs,
              borderRadius: radius.full,
            }}
          >
            <SegmentLabel option={option} selected={selected} disabled={disabled} />
          </Pressable>
        );
      })}
    </View>
  );
}
