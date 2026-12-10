import { Card, StarMark, Text, mix, radius, useTheme } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import type { CollectedPlant, CollectionSet } from './collections.types';
import { filledCount, gridCell, openSlotOf, slotDetailLines, slotFill } from './collections.utils';
import { DetailBox } from './DetailBox.component';
import { ExpandDetail } from './ExpandDetail.component';
import { SlotButton } from './SlotButton.component';

const COLUMNS = 4;
const COLUMN_GAP = 4;
const NUMBER_SHARE = 0.62;

function SetHead({ set, filled }: { set: CollectionSet; filled: number }) {
  const { color } = useTheme();
  const number = mix(color.ink, color.deep, NUMBER_SHARE);
  const done = filled === set.slots.length;
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
      }}
    >
      <Text variant="title3" emphasized size={19} leading={21.85} tracking={-0.01}>
        {set.name}
      </Text>
      {done ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 5,
            paddingVertical: 6,
            paddingLeft: 8,
            paddingRight: 10,
            borderRadius: radius.full,
            backgroundColor: mix(color.surfaceRaised, color.deep, 0.13),
          }}
        >
          <StarMark size={14} colour={number} />
          <Text variant="caption1" emphasized ink={number} size={12.5} leading={12.5}>
            Complete
          </Text>
        </View>
      ) : (
        <Text variant="subheadline" emphasized ink={number} tabularNumbers size={14} leading={14}>
          {`${filled} of ${set.slots.length}`}
        </Text>
      )}
    </View>
  );
}

type SetCardProps = {
  set: CollectionSet;
  collected: readonly CollectedPlant[];
  openKey: string | null;
  onOpen: (key: string | null) => void;
  popDelays: ReadonlyMap<string, number>;
};

function SlotGrid({
  set,
  collected,
  openKey,
  onOpen,
  popDelays,
  onHue,
}: SetCardProps & { onHue: (hue: string) => void }) {
  const [width, setWidth] = useState(0);
  const cell = gridCell(width, COLUMNS, COLUMN_GAP);
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        columnGap: COLUMN_GAP,
        rowGap: 14,
        marginTop: 16,
        marginHorizontal: -4,
        opacity: Math.min(1, cell),
      }}
      onLayout={(event) => {
        setWidth(event.nativeEvent.layout.width);
      }}
    >
      {set.slots.map((slot) => {
        const key = `${set.id}:${slot.id}`;
        return (
          <SlotButton
            key={key}
            set={set}
            slot={slot}
            fill={slotFill(set, slot.id, collected)}
            open={openKey === key}
            width={cell}
            popDelay={popDelays.get(key) ?? null}
            onPress={(slotHue) => {
              onHue(slotHue);
              onOpen(openKey === key ? null : key);
            }}
          />
        );
      })}
    </View>
  );
}

export function SetCard(props: SetCardProps) {
  const { set, collected, openKey } = props;
  const [hue, setHue] = useState('');
  const openSlot = openSlotOf(set, openKey);
  return (
    <Card
      padding="none"
      style={{ paddingTop: 20, paddingHorizontal: 18, paddingBottom: 18, borderRadius: 32 }}
    >
      <SetHead set={set} filled={filledCount(set, collected)} />
      <View style={{ marginTop: 5 }}>
        <Text variant="footnote" color="mute" size={13} leading={17.55}>
          {set.sub}
        </Text>
      </View>
      <SlotGrid {...props} onHue={setHue} />
      <ExpandDetail open={openSlot !== null}>
        {openSlot ? (
          <DetailBox
            hue={hue}
            title={openSlot.label}
            science={openSlot.science}
            lines={slotDetailLines(set, openSlot, collected)}
          />
        ) : null}
      </ExpandDetail>
    </Card>
  );
}
