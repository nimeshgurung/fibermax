import {
  Pressable,
  choreography,
  islandColors,
  timingConfig,
  usePrefersReducedMotion,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { AnswerCard } from './AnswerCard.component';
import type { CardActions } from './ask-max.types';
import { MaxAvatar, ThinkingDots } from './IslandParts.component';
import type { Island, IslandLayer } from './useIsland.hook';
import { islandGeometry, islandShadow } from './useIslandShape.hook';

const WEB = Platform.OS === 'web';
const MORPH_BLUR = 5;

function useLayerMotion(entering: boolean, leaving: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const progress = useSharedValue(entering ? 0 : 1);
  useEffect(() => {
    if (leaving) {
      progress.set(
        withTiming(0, timingConfig(choreography.morphOut, { easing: 'cssEaseIn', reduceMotion })),
      );
    } else if (entering) {
      progress.set(
        withDelay(
          choreography.morphLead,
          withTiming(1, timingConfig(choreography.morphIn, { easing: 'glide', reduceMotion })),
        ),
      );
    }
  }, [entering, leaving, progress, reduceMotion]);
  return useAnimatedStyle(() => {
    const value = progress.get();
    const motion = leaving
      ? {}
      : { transform: [{ translateY: 8 * (1 - value) }, { scale: 0.985 + 0.015 * value }] };
    const base = { opacity: value, ...motion };
    return WEB ? { ...base, filter: `blur(${MORPH_BLUR * (1 - value)}px)` } : base;
  });
}

function ThinkNode() {
  return (
    <View
      style={{
        height: islandGeometry.think.h,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 5,
        paddingRight: 13,
      }}
    >
      <MaxAvatar dimension={25} bob />
      <ThinkingDots />
    </View>
  );
}

type LayerProps = {
  layer: IslandLayer;
  leaving?: boolean;
  actions: CardActions;
  onMeasure?: (id: number, height: number) => void;
};

function Layer({ layer, leaving = false, actions, onMeasure }: LayerProps) {
  const style = useLayerMotion(layer.entering, leaving);
  return (
    <Animated.View
      pointerEvents={leaving ? 'none' : 'auto'}
      style={[
        leaving
          ? { position: 'absolute', left: 0, top: 0, width: layer.width }
          : { width: layer.width },
        style,
      ]}
      onLayout={(event) => {
        onMeasure?.(layer.id, event.nativeEvent.layout.height);
      }}
    >
      {layer.card ? <AnswerCard card={layer.card} actions={actions} /> : <ThinkNode />}
    </Animated.View>
  );
}

function Catcher({ island, actions }: { island: Island; actions: CardActions }) {
  if (island.mode !== 'card') return null;
  return (
    <Pressable
      feedback="none"
      accessibilityLabel="Close"
      style={StyleSheet.absoluteFill}
      onPressIn={actions.close}
    />
  );
}

function Layers({ island, actions }: { island: Island; actions: CardActions }) {
  const { current, outgoing } = island.layers;
  const { width } = island;
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          top: 0,
          left: '50%',
          marginLeft: -width / 2,
          width,
          transformOrigin: 'center top',
        },
        island.shape.contentStyle,
      ]}
    >
      {outgoing ? <Layer key={outgoing.id} layer={outgoing} leaving actions={actions} /> : null}
      {current ? (
        <Layer key={current.id} layer={current} actions={actions} onMeasure={island.onMeasure} />
      ) : null}
    </Animated.View>
  );
}

export function IslandView({ island, actions }: { island: Island; actions: CardActions }) {
  return (
    <>
      <Catcher island={island} actions={actions} />
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            top: islandGeometry.top,
            backgroundColor: islandColors.surface,
            boxShadow: islandShadow,
          },
          island.shape.shadowStyle,
        ]}
      />
      <Animated.View
        testID="ask-island"
        accessibilityLiveRegion="polite"
        pointerEvents={island.mode === 'card' ? 'auto' : 'none'}
        style={[
          {
            position: 'absolute',
            top: islandGeometry.top,
            overflow: 'hidden',
            backgroundColor: islandColors.surface,
          },
          island.shape.shapeStyle,
        ]}
      >
        <Layers island={island} actions={actions} />
      </Animated.View>
    </>
  );
}
