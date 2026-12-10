import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { hapticForInteraction, playHaptic } from '../../interactions';
import { Pressable, Text } from '../../primitives';
import type { TextProps } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, radius, space, withAlpha } from '../../tokens';
import { surfaceShadow } from '../surface-shadow';
import {
  segmentAccessibilityLabel,
  segmentHeightToken,
  segmentLabelColors,
  segmentTrackColor,
  selectedSegmentIndex,
} from './segmented-control.utils';
import type { SegmentAppearance, SegmentOption } from './segmented-control.utils';
import { useSegmentThumb } from './useSegmentThumb.hook';

export type SegmentedControlProps<Value extends string> = {
  options: readonly SegmentOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  accessibilityLabel: string;
  disabled?: boolean;
  appearance?: SegmentAppearance;
};

const TRACK_INSET = { accent: space.xxxs, plain: 3 } as const satisfies Record<
  SegmentAppearance,
  number
>;
const PLAIN_SEGMENT_HEIGHT = 30;

const LABEL_TYPE = {
  accent: { variant: 'subheadline' },
  plain: { variant: 'headline', size: 14, leading: 14 },
} as const satisfies Record<SegmentAppearance, Pick<TextProps, 'variant' | 'size' | 'leading'>>;

type SegmentLabelProps = {
  option: SegmentOption<string>;
  selected: boolean;
  disabled: boolean;
  appearance: SegmentAppearance;
};

function SegmentLabel({ option, selected, disabled, appearance }: SegmentLabelProps) {
  const colors = segmentLabelColors(selected, disabled, appearance);
  return (
    <>
      <Text
        {...LABEL_TYPE[appearance]}
        color={colors.label}
        align="center"
        emphasized={appearance === 'accent' && selected}
      >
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

type ThumbProps = {
  thumb: ReturnType<typeof useSegmentThumb>;
  appearance: SegmentAppearance;
};

function SegmentThumb({ thumb, appearance }: ThumbProps) {
  const theme = useTheme();
  const shadow =
    appearance === 'plain'
      ? [
          { offsetX: 0, offsetY: 2, blurRadius: 8, color: withAlpha(theme.color.ink, 0.12) },
          { offsetX: 0, offsetY: 0.5, blurRadius: 1, color: withAlpha(theme.color.ink, 0.1) },
        ]
      : surfaceShadow('low', theme);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          top: TRACK_INSET[appearance],
          bottom: TRACK_INSET[appearance],
          left: TRACK_INSET[appearance],
        },
        thumb.slideStyle,
      ]}
    >
      <Animated.View
        style={[
          {
            flex: 1,
            borderRadius: radius.full,
            backgroundColor: theme.color.surfaceRaised,
            boxShadow: shadow,
          },
          thumb.squeezeStyle,
        ]}
      />
    </Animated.View>
  );
}

export function SegmentedControl<Value extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
  disabled = false,
  appearance = 'accent',
}: SegmentedControlProps<Value>) {
  const theme = useTheme();
  const selectedIndex = selectedSegmentIndex(options, value);
  const inset = TRACK_INSET[appearance];
  const thumb = useSegmentThumb(selectedIndex, options.length, inset, appearance);
  const segmentHeight =
    appearance === 'plain' ? PLAIN_SEGMENT_HEIGHT : controlHeight[segmentHeightToken(options)];
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      onLayout={(event) => {
        thumb.measureTrack(event.nativeEvent.layout.width);
      }}
      style={{
        flexDirection: 'row',
        padding: inset,
        borderRadius: radius.full,
        backgroundColor: segmentTrackColor(theme.color, appearance),
      }}
    >
      <SegmentThumb thumb={thumb} appearance={appearance} />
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
            <SegmentLabel
              option={option}
              selected={selected}
              disabled={disabled}
              appearance={appearance}
            />
          </Pressable>
        );
      })}
    </View>
  );
}
