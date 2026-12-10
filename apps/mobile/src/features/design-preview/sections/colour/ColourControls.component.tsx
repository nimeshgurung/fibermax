import {
  Pressable,
  Text,
  controlHeight,
  palettes,
  radius,
  size,
  space,
  useThemeControls,
} from '@fibermax/design-system';
import type { ColorSchemePreference, PaletteName } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { progressSteps } from './colour-roles.data';

const PALETTE_NAMES = Object.keys(palettes) as PaletteName[];
const SWATCH_SIZE = 18;
const STEP_DOT_SIZE = 18;

const SCHEME_OPTIONS: readonly { value: ColorSchemePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

type OptionChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  leading?: ReactNode;
};

function OptionChip({ label, selected, onPress, leading }: OptionChipProps) {
  const { theme } = useThemeControls();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{
        minHeight: controlHeight.compact,
        paddingHorizontal: space.md,
        borderRadius: radius.full,
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.xs,
        backgroundColor: selected ? theme.color.primaryStrong : theme.color.surfaceRaised,
      }}
    >
      {leading}
      <Text variant="subheadline" color={selected ? 'onPrimaryStrong' : 'text'}>
        {label}
      </Text>
    </Pressable>
  );
}

function ControlRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: space.xs }}>
      <Text variant="footnote" color="textMuted">
        {title}
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.xs }}>{children}</View>
    </View>
  );
}

function ProgressStepper() {
  const { theme, setProgress } = useThemeControls();
  const lastStep = progressSteps.length - 1;
  const current = Math.round(theme.progress * lastStep);
  const goTo = (step: number) => {
    setProgress(Math.min(lastStep, Math.max(0, step)) / lastStep);
  };
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
      <OptionChip
        label="−"
        selected={false}
        onPress={() => {
          goTo(current - 1);
        }}
      />
      <View style={{ minWidth: 48, alignItems: 'center' }}>
        <Text variant="headline">{`${current * 10}%`}</Text>
      </View>
      <OptionChip
        label="+"
        selected={false}
        onPress={() => {
          goTo(current + 1);
        }}
      />
      <View style={{ flexDirection: 'row', flexShrink: 1, gap: space.xxxs }}>
        {progressSteps.map((value, index) => (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityLabel={`Fibre progress ${index * 10} percent`}
            hitSlop={space.xxs}
            onPress={() => {
              goTo(index);
            }}
            style={{
              width: STEP_DOT_SIZE / 2,
              height: STEP_DOT_SIZE,
              borderRadius: radius.xs,
              backgroundColor: index <= current ? theme.color.primary : theme.color.surfaceVariant,
            }}
          />
        ))}
      </View>
    </View>
  );
}

export function ColourControls() {
  const { theme, schemePreference, setPalette, setSchemePreference } = useThemeControls();
  return (
    <View style={{ gap: space.md }}>
      <ControlRow title="Palette">
        {PALETTE_NAMES.map((name) => (
          <OptionChip
            key={name}
            label={palettes[name].label}
            selected={theme.palette.name === name}
            onPress={() => {
              setPalette(name);
            }}
            leading={
              <View
                style={{
                  width: SWATCH_SIZE,
                  height: SWATCH_SIZE,
                  borderRadius: radius.full,
                  borderWidth: size.border,
                  borderColor: theme.color.outline,
                  backgroundColor: palettes[name].swatch,
                }}
              />
            }
          />
        ))}
      </ControlRow>
      <ControlRow title="Fibre progress">
        <ProgressStepper />
      </ControlRow>
      <ControlRow title="Appearance">
        {SCHEME_OPTIONS.map((option) => (
          <OptionChip
            key={option.value}
            label={option.label}
            selected={schemePreference === option.value}
            onPress={() => {
              setSchemePreference(option.value);
            }}
          />
        ))}
      </ControlRow>
    </View>
  );
}
