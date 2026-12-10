import { Card, HeroCount, Text, WaveTrack, mix } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import type { EatenPlant } from '@/shared/plants';
import { weeklyPlantGoal } from '@/shared/meals';
import { missingColours, varietyWords } from '../plan.utils';
import { usePlanInk } from '../usePlanInk.hook';
import { ColourRow } from './ColourRow.component';
import { PlantGrid } from './PlantGrid.component';

const TRACK_MARKS = [10, 20, weeklyPlantGoal];
const IDLE_FILL_SHARE = 0.38;
const COLOURS_GAP = 24;

function Track({ count, goalMet }: { count: number; goalMet: boolean }) {
  const ink = usePlanInk();
  return (
    <View style={{ marginTop: 18, marginBottom: 26 }}>
      <WaveTrack
        ratio={count / weeklyPlantGoal}
        fill={goalMet ? undefined : mix(ink.card, ink.deep, IDLE_FILL_SHARE)}
        accessibilityLabel={`${count} of ${weeklyPlantGoal} plants this week`}
      />
      {TRACK_MARKS.map((mark, index) => {
        const last = index === TRACK_MARKS.length - 1;
        return (
          <View
            key={mark}
            style={{
              position: 'absolute',
              top: 30,
              left: `${(mark / weeklyPlantGoal) * 100}%`,
              transform: [{ translateX: last ? '-100%' : '-50%' }],
            }}
          >
            <Text variant="caption2" color="mute" size={11} leading={11}>
              {String(mark)}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

type VarietyCardProps = {
  plants: readonly EatenPlant[];
  goalMet: boolean;
  freshKinds: ReadonlySet<number>;
  freshColours: ReadonlySet<string>;
};

export function VarietyCard({ plants, goalMet, freshKinds, freshColours }: VarietyCardProps) {
  const [open, setOpen] = useState<number | null>(null);
  const words = varietyWords(plants.length, weeklyPlantGoal, goalMet);
  const eaten = new Set(plants.flatMap((plant) => (plant.colour ? [plant.colour] : [])));
  const missing = missingColours(eaten);
  return (
    <Card
      padding="none"
      elevation="card"
      style={{
        marginTop: 18,
        paddingTop: 22,
        paddingHorizontal: 20,
        paddingBottom: 20,
        borderRadius: 32,
        overflow: 'visible',
      }}
    >
      <HeroCount count={plants.length} title={words.title} note={words.note} />
      <Track count={plants.length} goalMet={goalMet} />
      {plants.length ? (
        <PlantGrid plants={plants} open={open} onOpen={setOpen} fresh={freshKinds} />
      ) : null}
      <ColourRow eaten={eaten} fresh={freshColours} top={plants.length ? COLOURS_GAP : 0} />
      <View style={{ marginTop: 18 }}>
        <Text variant="headline" size={14.5} leading={19.58}>
          {missing.title}
        </Text>
        <View style={{ marginTop: 2 }}>
          <Text variant="footnote" color="mute" size={13} leading={17.55}>
            {missing.note}
          </Text>
        </View>
      </View>
    </Card>
  );
}
