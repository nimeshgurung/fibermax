import { Card, HeroCount, Text, WaveTrack, foodColours } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import type { CataloguePlant } from '@/shared/plants';
import { plantCatalogue } from '@/shared/plants';
import { collectionsCopy } from './collections.data';
import type { CollectedPlant } from './collections.types';
import {
  chipsFor,
  foodName,
  gridCell,
  heroWords,
  openFoodOf,
  stillToFind,
} from './collections.utils';
import { DetailBox } from './DetailBox.component';
import { ExpandDetail } from './ExpandDetail.component';
import { FoodTile } from './FoodTile.component';

const COLUMNS = 4;
const COLUMN_GAP = 4;
const ROW_GAP = 15;

type GridProps = {
  collected: readonly CollectedPlant[];
  openKey: string | null;
  onOpen: (key: string | null) => void;
  popDelays: ReadonlyMap<string, number>;
};

function FoodDetail({ plant, todo }: { plant: CataloguePlant; todo: boolean }) {
  const lead = todo ? 'Not in your collection yet. It would count towards:' : 'Counts towards:';
  return (
    <DetailBox
      hue={foodColours[plant.colour]}
      title={foodName(plant)}
      lines={[{ text: lead, muted: true }]}
      chips={chipsFor(plant)}
    />
  );
}

function HeroHead({ collected }: { collected: readonly CollectedPlant[] }) {
  const words = heroWords(collected);
  return (
    <>
      <HeroCount count={collected.length} title={words.title} note={words.note} />
      <View style={{ marginTop: 16 }}>
        <WaveTrack
          ratio={collected.length / plantCatalogue.length}
          accessibilityLabel={`${collected.length} of ${plantCatalogue.length} foods collected`}
        />
      </View>
    </>
  );
}

function FoodGrid({ collected, openKey, onOpen, popDelays }: GridProps) {
  const [width, setWidth] = useState(0);
  const cell = gridCell(width, COLUMNS, COLUMN_GAP);
  const tile = (plant: CataloguePlant, todo: boolean, isNew: boolean) => {
    const key = `f:${plant.id}`;
    return (
      <FoodTile
        key={key}
        plant={plant}
        todo={todo}
        isNew={isNew}
        open={openKey === key}
        width={cell}
        popDelay={popDelays.get(key) ?? null}
        onPress={() => {
          onOpen(openKey === key ? null : key);
        }}
      />
    );
  };
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        columnGap: COLUMN_GAP,
        rowGap: ROW_GAP,
        marginTop: 20,
        marginHorizontal: -4,
        opacity: Math.min(1, cell),
      }}
      onLayout={(event) => {
        setWidth(event.nativeEvent.layout.width);
      }}
    >
      {collected.map((each) => tile(each.plant, false, each.thisWeek))}
      <View style={{ width: '100%', marginTop: 10, marginBottom: -2, paddingHorizontal: 4 }}>
        <Text variant="subheadline" emphasized size={14} leading={16.8}>
          {collectionsCopy.stillToFind}
        </Text>
      </View>
      {stillToFind(collected).map((plant) => tile(plant, true, false))}
    </View>
  );
}

export function FoodsHero(props: GridProps) {
  const open = openFoodOf(props.openKey, props.collected);
  return (
    <Card
      padding="none"
      style={{ paddingTop: 20, paddingHorizontal: 18, paddingBottom: 18, borderRadius: 32 }}
    >
      <HeroHead collected={props.collected} />
      <FoodGrid {...props} />
      <ExpandDetail open={open !== null}>
        {open ? <FoodDetail plant={open.plant} todo={open.todo} /> : null}
      </ExpandDetail>
    </Card>
  );
}
