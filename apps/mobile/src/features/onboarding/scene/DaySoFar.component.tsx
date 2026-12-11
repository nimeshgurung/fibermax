import { Text, cornerCurve } from '@fibermax/design-system';
import { View } from 'react-native';
import { dayRows, useOnboardingState } from '../onboarding.store';
import type { DayRow } from '../onboarding.store';
import { SceneButton } from './SceneButton.component';
import { useFedColors } from './useFedColors.hook';

type DaySoFarProps = {
  meal: number;
  busy: boolean;
  onNext: () => void;
};

const ROW = { height: 40, gap: 4, padX: 12, radius: 12, above: 10, below: 14 } as const;

function MealRow({ row, current }: { row: DayRow; current: boolean }) {
  const fed = useFedColors();
  const said = row.said.trim() || 'Nothing';
  return (
    <View
      accessible
      accessibilityLabel={`${row.name}: ${said}, ${row.grams} grams`}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        height: ROW.height,
        paddingHorizontal: ROW.padX,
        borderRadius: ROW.radius,
        borderCurve: cornerCurve,
        backgroundColor: current ? fed.tint : undefined,
      }}
    >
      <Text variant="sceneLine" ink={current ? fed.deep : fed.mute}>
        {`${row.name} · `}
      </Text>
      <View style={{ flex: 1, marginRight: ROW.padX }}>
        <Text variant="sceneLine" numberOfLines={1} ellipsizeMode="tail">
          {said}
        </Text>
      </View>
      <Text variant="sceneLine" tabularNumbers>{`${row.grams} g`}</Text>
    </View>
  );
}

export function DaySoFar({ meal, busy, onNext }: DaySoFarProps) {
  const rows = dayRows(useOnboardingState().draft.answers, meal);
  return (
    <View style={{ alignSelf: 'stretch' }}>
      <View style={{ marginLeft: ROW.padX }}>
        <Text variant="sceneCaption">Your day so far</Text>
      </View>
      <View style={{ marginTop: ROW.above, gap: ROW.gap }}>
        {rows.map((row, index) => (
          <MealRow key={row.name} row={row} current={index === meal} />
        ))}
      </View>
      <SceneButton label="Next" gap={ROW.below} wide disabled={busy} onPress={onNext} />
    </View>
  );
}
