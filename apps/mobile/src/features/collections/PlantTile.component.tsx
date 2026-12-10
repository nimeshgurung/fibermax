import {
  Text,
  controlHeight,
  cornerCurve,
  radius,
  size,
  space,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { familyOf } from '@/shared/meals';
import type { Food } from '@/shared/meals';

const TILE = controlHeight.large + space.xxs;
const TILE_TINT = 0.28;
const STILL_TO_FIND_OPACITY = 0.45;

type PlantTileProps = {
  food: Food | null;
  collected: boolean;
};

function useTint(food: Food): string {
  const { family } = useTheme();
  const index = familyOf(food.group);
  const swatch =
    index === null
      ? family.nonPlant
      : (family.families[index % family.families.length] ?? family.nonPlant);
  return withAlpha(swatch.chip, TILE_TINT);
}

function Tile({
  label,
  caption,
  children,
}: {
  label?: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <View
      accessible={label !== undefined}
      accessibilityLabel={label}
      style={{ width: TILE, alignItems: 'center', gap: space.xxs }}
    >
      {children}
      <Text variant="caption2" color="textMuted" numberOfLines={1} align="center">
        {caption}
      </Text>
    </View>
  );
}

const square = {
  width: TILE,
  height: TILE,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: radius.lg,
  borderCurve: cornerCurve,
} as const;

function EmptySlot() {
  const { color } = useTheme();
  return (
    <Tile caption=" ">
      <View
        style={[
          square,
          { borderWidth: size.border, borderStyle: 'dashed', borderColor: color.outlineStrong },
        ]}
      />
    </Tile>
  );
}

function FoodSlot({ food, collected }: { food: Food; collected: boolean }) {
  const { color } = useTheme();
  const tint = useTint(food);
  return (
    <Tile label={collected ? food.label : `${food.label}, still to find`} caption={food.label}>
      <View
        style={[
          square,
          collected
            ? { backgroundColor: tint }
            : { backgroundColor: color.surfaceVariant, opacity: STILL_TO_FIND_OPACITY },
        ]}
      >
        <Text variant="title1">{food.emoji}</Text>
      </View>
    </Tile>
  );
}

export function PlantTile({ food, collected }: PlantTileProps) {
  return food ? <FoodSlot food={food} collected={collected} /> : <EmptySlot />;
}
