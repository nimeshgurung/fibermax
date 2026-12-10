import {
  Icon,
  MascotPortrait,
  Pressable,
  Text,
  fixedColors,
  hapticForInteraction,
  size,
  withAlpha,
} from '@fibermax/design-system';
import type { Palette } from '@fibermax/design-system';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { tileGeometry, tilePaint } from './settings.styles';
import { useTileMotion } from './useTileMotion.hook';

type ThemeTileProps = {
  palette: Palette;
  selected: boolean;
  onPick: () => void;
};

const LABEL_GAP = 7;
const CHECK_SCALE = 12 / 16;
const GROUND_SIDE = '14%';

function TileArt({
  palette,
  motion,
}: {
  palette: Palette;
  motion: ReturnType<typeof useTileMotion>;
}) {
  const paint = tilePaint(palette.swatch);
  return (
    <View
      style={{
        height: tileGeometry.height,
        borderRadius: tileGeometry.corner,
        overflow: 'hidden',
        backgroundImage: `radial-gradient(120% 90% at 50% 0%, ${paint.top}, ${paint.bottom})`,
        boxShadow: [
          {
            offsetX: 0,
            offsetY: 0,
            blurRadius: 0,
            spreadDistance: size.hairline,
            inset: true,
            color: paint.edge,
          },
        ],
      }}
    >
      <View
        style={{
          position: 'absolute',
          left: GROUND_SIDE,
          right: GROUND_SIDE,
          bottom: -tileGeometry.groundSink,
          height: tileGeometry.groundHeight,
          borderRadius: 999,
          backgroundColor: paint.ground,
        }}
      />
      <Animated.View
        style={[
          {
            position: 'absolute',
            left: '50%',
            bottom: -tileGeometry.mascotSink,
            marginLeft: -tileGeometry.mascot / 2,
          },
          motion.mascotStyle,
        ]}
      >
        <MascotPortrait palette={palette} dimension={tileGeometry.mascot} />
      </Animated.View>
      <Animated.View
        style={[
          styles.badge,
          {
            backgroundColor: paint.badge,
            boxShadow: [
              { offsetX: 0, offsetY: 2, blurRadius: 6, color: withAlpha(fixedColors.black, 0.18) },
            ],
          },
          motion.badgeStyle,
        ]}
      >
        <View style={{ transform: [{ scale: CHECK_SCALE }] }}>
          <Icon name="check" size="sm" color="onPrimaryStrong" />
        </View>
      </Animated.View>
    </View>
  );
}

export function ThemeTile({ palette, selected, onPick }: ThemeTileProps) {
  const motion = useTileMotion(selected);
  const paint = tilePaint(palette.swatch);
  return (
    <Pressable
      feedback="none"
      haptic={hapticForInteraction.selectionChange}
      accessibilityRole="radio"
      accessibilityLabel={palette.label}
      accessibilityState={{ checked: selected, selected }}
      onPressIn={motion.pressIn}
      onPressOut={motion.pressOut}
      onPress={() => {
        if (selected) return;
        onPick();
        motion.celebrate();
      }}
      style={{ flex: 1, alignItems: 'center', gap: LABEL_GAP }}
    >
      <Animated.View style={[{ alignSelf: 'stretch' }, motion.pressStyle]}>
        <Animated.View style={motion.popStyle}>
          <Animated.View style={[styles.ring, { backgroundColor: paint.ring }, motion.outerRing]} />
          <Animated.View style={[styles.ring, { backgroundColor: paint.gap }, motion.innerRing]} />
          <TileArt palette={palette} motion={motion} />
        </Animated.View>
      </Animated.View>
      <Text variant="tileLabel" emphasized={selected} align="center">
        {palette.label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  ring: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 },
  badge: {
    position: 'absolute',
    right: tileGeometry.badgeInset,
    top: tileGeometry.badgeInset,
    width: tileGeometry.badge,
    height: tileGeometry.badge,
    borderRadius: tileGeometry.badge / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
