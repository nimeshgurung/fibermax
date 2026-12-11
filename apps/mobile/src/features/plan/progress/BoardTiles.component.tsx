import {
  BobbingMascot,
  FoodColourDot,
  MicrobeGlyph,
  Text,
  VerticalGradient,
  foodColours,
  foodSwatch,
  mascotSize,
  radius,
} from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import type { AnimatedStyle } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import type { PlanTweak } from '../plan.types';
import { usePlanInk } from '../usePlanInk.hook';
import type { PlanInk } from '../usePlanInk.hook';
import { GoalHalo } from './GoalHalo.component';

const START = 46;
const HABIT = 56;
const GHOST = 52;
const GOAL = 70;
const GLYPH = 34;
const DOT = 15;
const PEDESTAL = { width: 88, height: 26 } as const;

type CentredProps = {
  x: number;
  y: number;
  size: number;
  children: ReactNode;
  popStyle?: AnimatedStyle<ViewStyle>;
};

function Centred({ x, y, size, children, popStyle }: CentredProps) {
  return (
    <Animated.View
      style={[
        { position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size },
        popStyle,
      ]}
    >
      {children}
    </Animated.View>
  );
}

export function StartTile({ x, y, grams }: { x: number; y: number; grams: number }) {
  const ink = usePlanInk();
  return (
    <Centred x={x} y={y} size={START}>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: radius.full,
          backgroundColor: ink.card,
          boxShadow: [
            {
              offsetX: 0,
              offsetY: 0,
              blurRadius: 0,
              spreadDistance: 3,
              inset: true,
              color: ink.soft,
            },
          ],
        }}
      >
        <Text variant="subheadline" emphasized color="mute" size={15} leading={15}>
          {String(grams)}
        </Text>
      </View>
    </Centred>
  );
}

type TweakTileProps = {
  x: number;
  y: number;
  tweak: PlanTweak;
  ghost: boolean;
  popStyle?: AnimatedStyle<ViewStyle>;
};

function tileLooks(ink: PlanInk, chip: string) {
  return {
    ghost: {
      size: GHOST,
      dot: -2.5,
      glyph: { opacity: 0.5, filter: [{ saturate: 0.6 }] },
      face: {
        backgroundColor: ink.card,
        borderWidth: 2.5,
        borderStyle: 'dashed',
        borderColor: ink.fade(ink.deep, 0.45),
      },
    },
    habit: {
      size: HABIT,
      dot: -8,
      glyph: {},
      face: {
        backgroundColor: ink.tinted(chip, 0.12),
        boxShadow: [
          { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: 3.5, color: chip },
          { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: 7, color: ink.card },
          { offsetX: 0, offsetY: 8, blurRadius: 18, color: ink.fade(chip, 0.32) },
        ],
      },
    },
  } satisfies Record<string, { size: number; dot: number; glyph: ViewStyle; face: ViewStyle }>;
}

export function TweakTile({ x, y, tweak, ghost, popStyle }: TweakTileProps) {
  const ink = usePlanInk();
  const chip = foodSwatch(ink.theme.family, tweak.kind).chip;
  const look = tileLooks(ink, chip)[ghost ? 'ghost' : 'habit'];
  return (
    <Centred x={x} y={y} size={look.size} popStyle={popStyle}>
      <View
        style={[
          { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: radius.full },
          look.face,
        ]}
      >
        <View style={look.glyph}>
          <MicrobeGlyph kind={tweak.kind} size={GLYPH} plain />
        </View>
      </View>
      {tweak.colour ? (
        <View style={{ position: 'absolute', right: look.dot, bottom: look.dot }}>
          <FoodColourDot colour={foodColours[tweak.colour]} diameter={DOT} />
        </View>
      ) : null}
    </Centred>
  );
}

function GoalFlag() {
  const ink = usePlanInk();
  return (
    <View style={{ position: 'absolute', left: 44, top: -22, width: 30, height: 34 }}>
      <FlagArt pole={ink.ink} cloth={ink.deep} edge={ink.card} />
    </View>
  );
}

function FlagArt({ pole, cloth, edge }: { pole: string; cloth: string; edge: string }) {
  return (
    <Svg width={30} height={34} viewBox="0 0 30 34">
      <Path d="M3 33V3" stroke={pole} strokeWidth={2.6} strokeLinecap="round" />
      <Path
        d="M4 3.5h21l-5 6.5 5 6.5H4z"
        fill={cloth}
        stroke={edge}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function GoalTile({ x, y, grams }: { x: number; y: number; grams: number }) {
  const ink = usePlanInk();
  return (
    <Centred x={x} y={y} size={GOAL}>
      <GoalHalo colour={ink.fade(ink.brand, 0.5)} size={GOAL} />
      <View
        style={{
          flex: 1,
          borderRadius: radius.full,
          overflow: 'hidden',
          boxShadow: [
            { offsetX: 0, offsetY: 12, blurRadius: 26, color: ink.fade(ink.deep, 0.38) },
            {
              offsetX: 0,
              offsetY: 0,
              blurRadius: 0,
              spreadDistance: 7,
              color: ink.tinted(ink.brand, 0.22),
            },
          ],
        }}
      >
        <VerticalGradient
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            transform: [{ rotate: '-40deg' }, { scale: 1.409 }],
          }}
          stops={[
            { offset: 0, colour: ink.brand },
            { offset: 1, colour: ink.deep },
          ]}
        />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
            <Text
              variant="title2"
              emphasized
              ink={ink.card}
              size={24}
              leading={24}
              tracking={-0.02}
            >
              {String(grams)}
            </Text>
            <Text
              variant="footnote"
              emphasized
              ink={ink.card}
              size={13}
              leading={13}
              tracking={-0.02}
            >
              g
            </Text>
          </View>
        </View>
      </View>
      <GoalFlag />
    </Centred>
  );
}

type PedestalMaxProps = { x: number; y: number; saturation: number; proud: boolean };

export function PedestalMax({ x, y, saturation, proud }: PedestalMaxProps) {
  const ink = usePlanInk();
  const size = mascotSize.pedestal;
  return (
    <>
      <View
        style={{
          position: 'absolute',
          left: x - PEDESTAL.width / 2,
          top: y - PEDESTAL.height / 2,
          width: PEDESTAL.width,
          height: PEDESTAL.height,
          borderRadius: '50%',
          overflow: 'hidden',
          boxShadow: [
            { offsetX: 0, offsetY: 7, blurRadius: 0, color: ink.deep },
            { offsetX: 0, offsetY: 14, blurRadius: 18, color: ink.fade(ink.deep, 0.35) },
          ],
        }}
      >
        <VerticalGradient
          style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 }}
          stops={[
            { offset: 0, colour: ink.tinted(ink.brand, 0.7) },
            { offset: 1, colour: ink.brand },
          ]}
        />
      </View>
      <Animated.View
        pointerEvents="none"
        style={{ position: 'absolute', left: x - size / 2, top: y - 4 - size * 0.93 }}
      >
        <BobbingMascot
          pose={proud ? 'joy' : 'idle'}
          dimension={size}
          vigour={1}
          saturation={saturation}
        />
      </Animated.View>
    </>
  );
}
