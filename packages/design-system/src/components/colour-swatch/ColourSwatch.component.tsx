import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { hapticForInteraction } from '../../interactions';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, iconSize, radius, size, space } from '../../tokens';
import { useSelectionRing } from './useSelectionRing.hook';

type SwatchBaseProps = {
  colour: string;
  accessibilityLabel: string;
};

type SmallSwatchProps = SwatchBaseProps & {
  size: 'small';
};

type SelectableSwatchProps = SwatchBaseProps & {
  size?: 'regular';
  selected: boolean;
  onPress: () => void;
};

export type ColourSwatchProps = SmallSwatchProps | SelectableSwatchProps;

function SmallSwatch({ colour, accessibilityLabel }: SmallSwatchProps) {
  const { color } = useTheme();
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={{
        width: iconSize.sm,
        height: iconSize.sm,
        borderRadius: radius.full,
        borderWidth: space.xxxs,
        borderColor: color.surfaceRaised,
        backgroundColor: colour,
      }}
    />
  );
}

function SelectableSwatch({
  colour,
  accessibilityLabel,
  selected,
  onPress,
}: SelectableSwatchProps) {
  const { color } = useTheme();
  const ringStyle = useSelectionRing(selected);
  return (
    <Pressable
      haptic={hapticForInteraction.selectionChange}
      accessibilityRole="radio"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: selected, selected }}
      onPress={onPress}
      style={{
        width: size.touchTarget,
        height: size.touchTarget,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { borderRadius: radius.full, borderWidth: size.focusRing, borderColor: colour },
          ringStyle,
        ]}
      />
      <View
        style={{
          width: controlHeight.compact,
          height: controlHeight.compact,
          borderRadius: radius.full,
          borderWidth: size.border,
          borderColor: color.outline,
          backgroundColor: colour,
        }}
      />
    </Pressable>
  );
}

export function ColourSwatch(props: ColourSwatchProps) {
  if (props.size === 'small') return <SmallSwatch {...props} />;
  return <SelectableSwatch {...props} />;
}
