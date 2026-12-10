import { foodGroups } from '@fibermax/api-contract';
import {
  Card,
  Numeral,
  Screen,
  SettingsGroup,
  SettingsRow,
  Text,
  radius,
  space,
  useTheme,
} from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { foodCatalogue, groupNames, useMeals, weeklyPlantGoal } from '@/shared/meals';
import type { Food } from '@/shared/meals';
import { SettingsButton, useTabChromeInset } from '@/shared/navigation';
import { PlantTile } from './PlantTile.component';

const TRACK_HEIGHT = space.sm;
const STILL_TO_FIND_COUNT = 8;
const plantGroups = foodGroups.filter((group) => group !== 'not-plant');

function TileGrid({ children }: { children: ReactNode }) {
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.md }}>{children}</View>;
}

function PlantCount({ count }: { count: number }) {
  const { color } = useTheme();
  const share = Math.min(1, count / weeklyPlantGoal);
  return (
    <Card>
      <View style={{ gap: space.sm }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: space.xs }}>
          <Numeral value={count} variant="display" color="textAccent" />
          <Text variant="headline" color="textMuted">
            {`of ${weeklyPlantGoal} plants this week`}
          </Text>
        </View>
        <View
          style={{
            height: TRACK_HEIGHT,
            borderRadius: radius.full,
            backgroundColor: color.surfaceVariant,
          }}
        >
          <View
            style={{
              width: `${share * 100}%`,
              height: TRACK_HEIGHT,
              borderRadius: radius.full,
              backgroundColor: color.primary,
            }}
          />
        </View>
        <Text variant="footnote" color="textMuted">
          Fruit, veg, beans, grains, nuts and seeds. Every different plant counts once a week.
        </Text>
      </View>
    </Card>
  );
}

function slotsFor(plants: readonly Food[]): { key: string; food: Food | null }[] {
  const empty = Math.max(0, weeklyPlantGoal - plants.length);
  return [
    ...plants.map((food) => ({ key: food.label, food })),
    ...Array.from({ length: empty }, (_, place) => ({
      key: `empty-${plants.length + place}`,
      food: null,
    })),
  ];
}

export function CollectionsScreen() {
  const { weekPlants } = useMeals();
  const chromeInset = useTabChromeInset();
  const collected = new Set(weekPlants.map((food) => food.label));
  const stillToFind = foodCatalogue
    .filter((food) => !collected.has(food.label))
    .slice(0, STILL_TO_FIND_COUNT);
  return (
    <Screen scroll title="Collections" subtitle="Plants this week" trailing={<SettingsButton />}>
      <PlantCount count={weekPlants.length} />
      <TileGrid>
        {slotsFor(weekPlants).map((slot) => (
          <PlantTile key={slot.key} food={slot.food} collected />
        ))}
      </TileGrid>
      <SettingsGroup title="By group" footer="Each group feeds different gut bacteria.">
        {plantGroups.map((group) => (
          <SettingsRow
            key={group}
            variant="value"
            title={groupNames[group]}
            value={String(weekPlants.filter((food) => food.group === group).length)}
          />
        ))}
      </SettingsGroup>
      {stillToFind.length > 0 ? (
        <View style={{ gap: space.md }}>
          <Text variant="title3">Still to find</Text>
          <TileGrid>
            {stillToFind.map((food) => (
              <PlantTile key={food.label} food={food} collected={false} />
            ))}
          </TileGrid>
        </View>
      ) : null}
      <View style={{ height: chromeInset }} />
    </Screen>
  );
}
