import {
  Pressable,
  Text,
  contentSizeCategories,
  controlHeight,
  radius,
  space,
  useTheme,
} from '@fibermax/design-system';
import { View } from 'react-native';

type TextSizeStepperProps = {
  index: number;
  onChange: (index: number) => void;
};

const LAST_INDEX = contentSizeCategories.length - 1;

type StepButtonProps = {
  label: string;
  disabled: boolean;
  onPress: () => void;
};

function StepButton({ label, disabled, onPress }: StepButtonProps) {
  const { color } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={{
        minWidth: controlHeight.regular,
        height: controlHeight.regular,
        paddingHorizontal: space.lg,
        borderRadius: radius.full,
        justifyContent: 'center',
        backgroundColor: color.surfaceRaised,
        opacity: disabled ? 0.4 : 1,
      }}
    >
      <Text variant="headline">{label}</Text>
    </Pressable>
  );
}

export function TextSizeStepper({ index, onChange }: TextSizeStepperProps) {
  const category = contentSizeCategories[index] ?? contentSizeCategories[0];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
      <StepButton
        label="Smaller"
        disabled={index <= 0}
        onPress={() => {
          onChange(Math.max(0, index - 1));
        }}
      />
      <View style={{ flex: 1, alignItems: 'center' }} accessibilityLiveRegion="polite">
        <Text variant="subheadline" emphasized align="center" numberOfLines={1}>
          {category.name}
        </Text>
        <Text variant="footnote" color="textMuted" tabularNumbers>
          {`×${category.fontScale.toFixed(2)}`}
        </Text>
      </View>
      <StepButton
        label="Larger"
        disabled={index >= LAST_INDEX}
        onPress={() => {
          onChange(Math.min(LAST_INDEX, index + 1));
        }}
      />
    </View>
  );
}
