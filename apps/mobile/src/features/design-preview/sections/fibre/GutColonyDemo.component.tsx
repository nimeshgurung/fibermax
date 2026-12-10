import { GutColony, colonyKinds } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import { DemoCard } from '../motion/DemoCard.component';

const BOX = { height: 300, top: 20, bottom: 280 } as const;
const STARTER = [{ grams: 4, kind: 0 }] as const;
const BEANS = { grams: 6, kind: 10 } as const;
const BURST = { x: 195, y: 260 } as const;
const FULL = 1;
const HUNGRY = 0.05;

export function GutColonyDemo() {
  const [meals, setMeals] = useState<readonly { grams: number; kind: number }[]>(STARTER);
  const [progress, setProgress] = useState(HUNGRY);
  return (
    <DemoCard
      title="Gut colony"
      caption="Max's microbes. They drift slowly when the day is empty, brighten and wander more as fibre comes in, and new ones fountain up for each plant food."
      actions={[
        {
          label: 'Feed beans',
          onPress: () => {
            setMeals((current) => [...current, BEANS]);
            setProgress(FULL);
          },
        },
        {
          label: 'Reset',
          onPress: () => {
            setMeals(STARTER);
            setProgress(HUNGRY);
          },
        },
      ]}
    >
      <View style={{ height: BOX.height, overflow: 'hidden' }}>
        <GutColony
          kinds={colonyKinds(meals)}
          progress={progress}
          dimmed={false}
          zoneTop={BOX.top}
          zoneBottom={BOX.bottom}
          burstFrom={BURST}
        />
      </View>
    </DemoCard>
  );
}
