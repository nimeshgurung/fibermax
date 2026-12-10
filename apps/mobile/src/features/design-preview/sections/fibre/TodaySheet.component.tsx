import {
  FibreCounter,
  MealRow,
  ProgressSquiggle,
  Text,
  WeekStrip,
  cornerCurve,
  layout,
  radius,
  space,
  useTheme,
} from '@fibermax/design-system';
import { View } from 'react-native';
import { FIBRE_GOAL } from './fibre-preview.data';
import type { TodaySceneState } from './useTodayScene.hook';

type TodaySheetProps = {
  scene: TodaySceneState;
};

export function TodaySheet({ scene }: TodaySheetProps) {
  const { color } = useTheme();
  return (
    <View
      style={{
        gap: space.lg,
        padding: layout.cardPadding,
        borderTopLeftRadius: radius.xxl,
        borderTopRightRadius: radius.xxl,
        borderCurve: cornerCurve,
        backgroundColor: color.surfaceRaised,
      }}
    >
      <WeekStrip
        today={scene.today}
        selectedDate={scene.selectedDate}
        onSelectDate={scene.setSelectedDate}
        fibreByDay={scene.fibreByDay}
        goal={FIBRE_GOAL}
      />
      <View style={{ gap: space.xxs }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: space.sm }}>
          <Text variant="subheadline" emphasized>
            Today
          </Text>
          <Text variant="subheadline" color="textMuted">
            {scene.plants === 1 ? '1 plant' : `${scene.plants} plants`}
          </Text>
        </View>
        <FibreCounter grams={scene.grams} goal={FIBRE_GOAL} />
      </View>
      <ProgressSquiggle grams={scene.grams} goal={FIBRE_GOAL} eatenInOrder={scene.eatenInOrder} />
      <View>
        <Text variant="footnote" color="textMuted" emphasized>
          Eaten today
        </Text>
        {scene.meals.map((meal, index) => (
          <MealRow
            key={meal.id}
            meal={meal}
            separated={index > 0}
            fresh={meal.id === scene.freshId}
          />
        ))}
      </View>
    </View>
  );
}
