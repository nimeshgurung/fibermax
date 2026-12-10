import {
  Text,
  radius,
  space,
  useArcFlight,
  useMascotMotion,
  useTheme,
} from '@fibermax/design-system';
import type { Rect } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { DemoCard } from './DemoCard.component';
import { MASCOT_BODY, MascotFigure } from './MascotFigure.component';

const STAGE_HEIGHT = 260;
const MOUTH_HEIGHT_SHARE = 0.62;
const FOOD_LABEL = 'Oats 4 g';

type Point = { x: number; y: number };

export function FoodFlightDemo() {
  const { color } = useTheme();
  const mascot = useMascotMotion();
  const flight = useArcFlight();
  const [chip, setChip] = useState<Rect | null>(null);
  const [mouth, setMouth] = useState<Point | null>(null);
  const [flying, setFlying] = useState(false);

  const feed = () => {
    if (!chip || !mouth || flying) return;
    setFlying(true);
    flight.launch(chip, mouth, () => {
      setFlying(false);
      mascot.chew();
    });
  };

  return (
    <DemoCard
      title="Food flies to Max"
      caption="The chip shrinks to a bead along a lifted arc, is swallowed at half size, then Max chews in three beats. Reduced motion fades it out in place."
      actions={[{ label: 'Feed Max', onPress: feed }]}
    >
      <View style={{ height: STAGE_HEIGHT }}>
        <View
          onLayout={({ nativeEvent: { layout } }) => {
            setMouth({
              x: layout.x + layout.width / 2,
              y: layout.y + MASCOT_BODY * MOUTH_HEIGHT_SHARE,
            });
          }}
          style={{ position: 'absolute', top: space.lg, alignSelf: 'center' }}
        >
          <MascotFigure motion={mascot} />
        </View>
        <View
          onLayout={({ nativeEvent: { layout } }) => {
            setChip(layout);
          }}
          style={{
            position: 'absolute',
            left: space.xs,
            bottom: space.xs,
            opacity: flying ? 0 : 1,
            paddingHorizontal: space.md,
            paddingVertical: space.xs,
            borderRadius: radius.full,
            backgroundColor: color.primary,
          }}
        >
          <Text variant="subheadline" color="onPrimary">
            {FOOD_LABEL}
          </Text>
        </View>
        <Animated.View
          style={[
            {
              pointerEvents: 'none',
              overflow: 'hidden',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: radius.full,
              backgroundColor: color.primary,
            },
            flight.style,
          ]}
        >
          <Animated.View style={flight.labelStyle}>
            <Text variant="subheadline" color="onPrimary" numberOfLines={1}>
              {FOOD_LABEL}
            </Text>
          </Animated.View>
        </Animated.View>
      </View>
    </DemoCard>
  );
}
