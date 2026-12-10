import {
  FibreCounter,
  FoodChip,
  MealRow,
  ProgressSquiggle,
  TabBar,
  WeekStrip,
  space,
} from '@fibermax/design-system';
import type { TabBarItem } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import { DemoCard } from '../motion/DemoCard.component';
import { FIBRE_GOAL, galleryMeals, sampleFoods } from './fibre-preview.data';
import { useFibreByDay } from './useTodayScene.hook';

const GRAMS_STEP = 5;

const previewTabs: readonly TabBarItem[] = [
  { key: 'today', label: 'Today', icon: 'calendar' },
  { key: 'plan', label: 'Plan', icon: 'vine' },
  { key: 'collections', label: 'Collections', icon: 'jar' },
];

export function CounterDemo() {
  const [grams, setGrams] = useState(12);
  const change = (by: number) => {
    setGrams((current) => Math.max(0, current + by));
  };
  return (
    <DemoCard
      title="Fibre counter and gut tube"
      caption="The number counts up and bumps when food lands. The tube fills along its wave; VoiceOver reads both as grams of the goal."
      actions={[
        {
          label: `−${GRAMS_STEP} g`,
          onPress: () => {
            change(-GRAMS_STEP);
          },
        },
        {
          label: `+${GRAMS_STEP} g`,
          onPress: () => {
            change(GRAMS_STEP);
          },
        },
      ]}
    >
      <FibreCounter grams={grams} goal={FIBRE_GOAL} />
      <ProgressSquiggle grams={grams} goal={FIBRE_GOAL} />
    </DemoCard>
  );
}

export function WeekStripDemo() {
  const [today] = useState(() => new Date());
  const [selected, setSelected] = useState(today);
  const fibreByDay = useFibreByDay(today, 0);
  return (
    <DemoCard
      title="Week and month"
      caption="Each past day is coloured by its fibre. Today has a dot, the chosen day a ring, future days are dashed. Tap the month to open the calendar."
    >
      <WeekStrip
        today={today}
        selectedDate={selected}
        onSelectDate={setSelected}
        fibreByDay={fibreByDay}
        goal={FIBRE_GOAL}
        defaultExpanded
      />
    </DemoCard>
  );
}

export function MealRowDemo() {
  return (
    <DemoCard
      title="Meal rows"
      caption="An emoji, a photo sticker or a plain row with no fibre. Tap a row to see each food."
    >
      <View>
        {galleryMeals.map((meal, index) => (
          <MealRow key={meal.id} meal={meal} separated={index > 0} />
        ))}
      </View>
    </DemoCard>
  );
}

export function FoodChipDemo() {
  return (
    <DemoCard
      title="Food chips and beads"
      caption="Each food family has its colour. Chips fly into Max; beads mark foods in a meal row."
    >
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
        {sampleFoods.map((food) => (
          <FoodChip key={food.name} name={food.name} family={food.family} grams={food.grams} />
        ))}
        <FoodChip name="white toast" family={null} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
        {sampleFoods.map((food) => (
          <FoodChip key={food.name} name={food.name} family={food.family} variant="bead" />
        ))}
      </View>
    </DemoCard>
  );
}

export function TabBarDemo() {
  const [selected, setSelected] = useState('today');
  return (
    <DemoCard
      title="Tab bar"
      caption="The floating bar used across the app. The pill slides to the chosen tab, its icon switches to colour and you feel a tick."
    >
      <TabBar items={previewTabs} selectedKey={selected} onSelect={setSelected} />
    </DemoCard>
  );
}
