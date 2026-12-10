import {
  Pressable,
  Text,
  ambientDuration,
  fixedColors,
  islandColors,
  plantColours,
  timingConfig,
  usePrefersReducedMotion,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import type { PlantColour } from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { colourOrder } from './ask-max.data';
import type { Swap } from './ask-max.data';
import type { CardActions } from './ask-max.types';
import {
  colourName,
  coloursLabel,
  rowMeta,
  swapNote,
  varietyHead,
  varietyPicks,
  varietySub,
} from './ask-max.utils';
import { CardBody, CardHead, CardSub, CardTop, FitLine, white } from './CardParts.component';
import { PlantTile } from './IslandParts.component';

const DOT = 24;

function Check() {
  return (
    <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12.5l4.5 4.5L19 7.5"
        stroke={fixedColors.white}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ColourDot({ colour, had }: { colour: PlantColour; had: boolean }) {
  const paint = plantColours[colour];
  const still = usePrefersReducedMotion() || had;
  const pulse = useSharedValue(0);
  useEffect(() => {
    if (still) return undefined;
    pulse.set(
      withRepeat(
        withTiming(1, timingConfig(ambientDuration.ring / 2, { easing: 'cssEaseInOut' })),
        -1,
        true,
      ),
    );
    return () => {
      cancelAnimation(pulse);
    };
  }, [pulse, still]);
  const ringStyle = useAnimatedStyle(() => ({
    boxShadow: had
      ? []
      : [
          { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: 2.5, color: paint, inset: true },
          {
            offsetX: 0,
            offsetY: 0,
            blurRadius: 0,
            spreadDistance: 5 * pulse.get(),
            color: withAlpha(paint, 0.22),
          },
        ],
  }));
  return (
    <Animated.View
      style={[
        {
          width: DOT,
          height: DOT,
          borderRadius: DOT / 2,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: had ? paint : 'transparent',
        },
        ringStyle,
      ]}
    >
      {had ? <Check /> : null}
    </Animated.View>
  );
}

type VarietyRowProps = {
  swap: Swap;
  meta: string;
  action?: { label: string; hint: string; onPress: () => void };
};

export function VarietyRow({ swap, meta, action }: VarietyRowProps) {
  const { palette } = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingTop: 9,
        paddingBottom: 9,
        paddingRight: 9,
        paddingLeft: 10,
        borderRadius: 24,
        backgroundColor: white(0.085),
      }}
    >
      <PlantTile swap={swap} size="row" />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text variant="islandItemSmall" ink={fixedColors.white}>
          {swap.title}
        </Text>
        <View style={{ marginTop: 3, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: plantColours[swap.colour],
            }}
          />
          <Text variant="islandMeta" ink={white(0.58)}>
            {meta}
          </Text>
        </View>
      </View>
      {action ? (
        <Pressable
          feedback="mini"
          accessibilityRole="button"
          accessibilityLabel={action.hint}
          onPress={action.onPress}
          style={{
            height: 36,
            paddingHorizontal: 16,
            borderRadius: 18,
            justifyContent: 'center',
            backgroundColor: palette.swatch,
          }}
        >
          <Text variant="islandMini" ink={islandColors.onAccent}>
            {action.label}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function rowAction(swap: Swap, swapping: Swap | undefined, actions: CardActions) {
  if (!swapping) {
    return {
      label: 'Add',
      hint: `Add ${swap.title}`,
      onPress: () => {
        actions.add(swap);
      },
    };
  }
  return {
    label: 'Swap',
    hint: `Swap the ${swapping.nick} one for ${swap.title.toLowerCase()}`,
    onPress: () => {
      actions.swapIn(swapping, swap);
    },
  };
}

type PicksProps = { picks: readonly Swap[]; swapping: Swap | undefined; actions: CardActions };

function Picks({ picks, swapping, actions }: PicksProps) {
  if (!picks.length) return null;
  return (
    <>
      {swapping ? <FitLine>{swapNote(actions.plan.pace, swapping)}</FitLine> : null}
      <View style={{ marginTop: 12, gap: 8 }}>
        {picks.map((swap) => (
          <VarietyRow
            key={swap.id}
            swap={swap}
            meta={rowMeta(swap, actions.week)}
            action={rowAction(swap, swapping, actions)}
          />
        ))}
      </View>
    </>
  );
}

export function VarietyCard({ actions }: { actions: CardActions }) {
  const { missing, picks, swapping } = varietyPicks(actions.plan, actions.week);
  const names = missing.map((colour) => colourName(colour.id));
  const had = colourOrder.filter((colour) => actions.week.colours.has(colour.id));
  return (
    <CardBody>
      <CardTop tag="Variety" />
      <CardHead>{varietyHead(missing.length)}</CardHead>
      <CardSub>{varietySub(names)}</CardSub>
      <View
        accessibilityRole="image"
        accessibilityLabel={coloursLabel(
          had.map((colour) => colour.label.toLowerCase()),
          names,
        )}
        style={{
          flexDirection: 'row',
          gap: 10,
          marginTop: 14,
          marginHorizontal: 4,
          marginBottom: picks.length ? 0 : 2,
        }}
      >
        {colourOrder.map((colour) => (
          <ColourDot key={colour.id} colour={colour.id} had={actions.week.colours.has(colour.id)} />
        ))}
      </View>
      <Picks picks={picks} swapping={swapping} actions={actions} />
    </CardBody>
  );
}
