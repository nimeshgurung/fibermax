import { StyleSheet, View } from 'react-native';
import { FoodBead } from './FoodBead.component';
import { LensChip } from './LensChip.component';
import { LensSticker } from './LensSticker.component';
import { PlusBadge } from './PlusBadge.component';
import type { usePhoto } from './usePhoto.hook';
import type { TodayRun } from './useTodayRun.hook';

type TodayFlyLayerProps = {
  run: TodayRun;
  photo: ReturnType<typeof usePhoto>;
};

export function TodayFlyLayer({ run, photo }: TodayFlyLayerProps) {
  const { feeding, sheetTop } = run;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LensSticker
        source={photo.plate.source}
        circle={photo.plate.circle}
        leg={photo.sticker.leg}
        progress={photo.sticker.legProgress}
      />
      {photo.chips.chips.map((chip, index) => (
        <LensChip
          key={chip.key}
          label={chip.food.label}
          fill={chip.fill}
          at={chip.at}
          hidden={feeding.gone.has(chip.key)}
          onSize={(width, height) => {
            photo.chips.onChipSize(index, { width, height });
          }}
          onRef={(view) => {
            photo.chips.onChipRef(index, view);
          }}
        />
      ))}
      {feeding.bead ? (
        <FoodBead
          key={feeding.bead.key}
          label={feeding.bead.label}
          fill={feeding.bead.fill}
          from={feeding.bead.from}
          progress={feeding.beadProgress}
          sheetTop={sheetTop}
        />
      ) : null}
      {feeding.plus ? (
        <PlusBadge
          key={feeding.plus.key}
          grams={feeding.plus.grams}
          from={feeding.plus.from}
          to={feeding.plus.to}
          progress={feeding.plusProgress}
        />
      ) : null}
    </View>
  );
}
