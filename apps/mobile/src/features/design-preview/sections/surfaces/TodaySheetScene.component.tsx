import { BottomSheet, Card, Numeral, Text, layout, space, useTheme } from '@fibermax/design-system';
import { useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ActionPill } from './ActionPill.component';
import { sampleMeals } from './surfaces-preview.data';

const PEEK_SHARE = 0.42;
const TUCK_VISIBLE = 150;
const RESTING_LABELS = ['Expanded', 'Collapsed'] as const;
const BUSY_LABELS = ['Tucked away'] as const;

type TodaySheetSceneProps = {
  onClose: () => void;
};

function TodayHeader({ grams }: { grams: number }) {
  return (
    <View style={{ gap: space.xxs }}>
      <Text variant="subheadline" color="textMuted" emphasized>
        Today
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: space.sm }}>
        <Numeral value={grams} variant="display" color="textAccent" unit="g" spokenUnit="grams" />
        <Text variant="subheadline" color="textMuted">
          of 30 g fibre
        </Text>
      </View>
    </View>
  );
}

export function TodaySheetScene({ onClose }: TodaySheetSceneProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const [busy, setBusy] = useState(false);
  const [detent, setDetent] = useState(1);
  const { height } = useWindowDimensions();
  const snapPoints = busy
    ? [height - TUCK_VISIBLE]
    : [insets.top + space.sm, Math.round(height * PEEK_SHARE)];
  const labels = busy ? BUSY_LABELS : RESTING_LABELS;
  const grams = sampleMeals.reduce((total, meal) => total + meal.grams, 0);
  return (
    <View style={{ flex: 1, backgroundColor: color.backgroundDeep }}>
      <View
        style={{
          paddingTop: insets.top + space.xl,
          paddingHorizontal: layout.screenGutter,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <ActionPill
          label="Busy"
          active={busy}
          onPress={() => {
            setBusy((current) => !current);
          }}
        />
        <ActionPill label="Done" onPress={onClose} />
      </View>
      <BottomSheet
        snapPoints={snapPoints}
        detentLabels={labels}
        accessibilityLabel="Today sheet"
        initialIndex={1}
        onSnap={setDetent}
        header={<TodayHeader grams={grams} />}
      >
        <Text variant="footnote" color="textMuted">
          {`${labels[detent] ?? labels[0]}. Tap or drag the grabber; at the top the list scrolls, and pulling down from its top hands the drag back to the sheet.`}
        </Text>
        {sampleMeals.map((meal) => (
          <Card key={meal.name} elevation="low" tone="surface" padding="md" corner="lg">
            <Text variant="headline">{meal.name}</Text>
            <Text variant="footnote" color="textMuted">
              {`${meal.time} · ${meal.grams} g`}
            </Text>
          </Card>
        ))}
      </BottomSheet>
    </View>
  );
}
