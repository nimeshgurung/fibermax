import {
  GlyphTile,
  NewBadge,
  Pressable,
  Text,
  foodColours,
  mix,
  useTheme,
} from '@fibermax/design-system';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { CataloguePlant } from '@/shared/plants';
import { newFoodPop } from './collections.motion';
import { foodName, foodTileLook } from './collections.utils';
import { usePopIn } from './usePopIn.hook';

const TILE = 58;
const GLYPH = 40;
const NUMBER_SHARE = 0.62;

type FoodTileProps = {
  plant: CataloguePlant;
  todo: boolean;
  isNew: boolean;
  open: boolean;
  width: number;
  popDelay: number | null;
  onPress: () => void;
};

export function FoodTile({ plant, todo, isNew, open, width, popDelay, onPress }: FoodTileProps) {
  const { color } = useTheme();
  const look = foodTileLook(todo, isNew, open);
  const hues = { [String(true)]: color.ink, [String(false)]: foodColours[plant.colour] };
  const tones = {
    number: mix(color.ink, color.deep, NUMBER_SHARE),
    ink: color.ink,
    mute: color.mute,
  };
  const popStyle = usePopIn(newFoodPop, popDelay);
  const name = foodName(plant);
  return (
    <View style={{ width }}>
      <Pressable
        feedback="plant"
        accessibilityLabel={`${name}${look.suffix}`}
        accessibilityState={{ expanded: open }}
        onPress={onPress}
        style={{ alignItems: 'center', gap: 7 }}
      >
        <Animated.View style={popStyle}>
          <GlyphTile
            kind={plant.kind}
            size={TILE}
            glyphSize={GLYPH}
            background={mix(color.surfaceRaised, hues[String(todo)] ?? color.ink, look.share)}
            dimmed={todo}
          />
        </Animated.View>
        <Text variant="caption1" numberOfLines={1} ink={tones[look.tone]} size={12} leading={14.4}>
          {name}
        </Text>
      </Pressable>
      {look.badge ? <NewBadge right={4} /> : null}
    </View>
  );
}
