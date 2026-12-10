import { Text, space, usePrefersReducedMotion } from '@fibermax/design-system';
import { View } from 'react-native';
import { DemoCard } from './DemoCard.component';
import { PreviewButton } from './PreviewButton.component';
import { reduceMotionModes } from './motion-preview.data';

type ReduceMotionToggleProps = {
  mode: boolean | null;
  onChange: (mode: boolean | null) => void;
};

export function ReduceMotionToggle({ mode, onChange }: ReduceMotionToggleProps) {
  const reduced = usePrefersReducedMotion();
  return (
    <DemoCard
      title="Reduce Motion"
      caption="Simulate the iOS Reduce Motion setting for this page. Movement becomes fades or instant changes; colour and counting still ease."
    >
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
        {reduceMotionModes.map((option) => (
          <PreviewButton
            key={option.label}
            label={option.label}
            selected={option.value === mode}
            onPress={() => {
              onChange(option.value);
            }}
          />
        ))}
      </View>
      <Text variant="footnote" color="textMuted">
        {reduced ? 'Movement is reduced.' : 'Full motion.'}
      </Text>
    </DemoCard>
  );
}
