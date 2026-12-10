import {
  BobbingMascot,
  ChevronMark,
  FoodColourDot,
  GlyphTile,
  HeroCount,
  MicrobeGlyph,
  NewBadge,
  StarMark,
  Text,
  ThemeScope,
  TickMark,
  VerticalGradient,
  WaveTrack,
  foodColours,
  foodSwatch,
  layout,
  mix,
  rewardStar,
  space,
  useTheme,
} from '@fibermax/design-system';
import type { FoodColourName } from '@fibermax/design-system';
import { View } from 'react-native';

const KINDS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const COLOURS = Object.keys(foodColours) as FoodColourName[];
const TILE_SHARE = 0.14;

function Row({ children }: { children: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.md, alignItems: 'center' }}>
      {children}
    </View>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: space.sm }}>
      <Text variant="headline">{title}</Text>
      {children}
    </View>
  );
}

export function MicrobesPreview() {
  const { color, family } = useTheme();
  return (
    <View style={{ gap: layout.sectionGap }}>
      <Block title="Microbe glyphs">
        <Row>
          {KINDS.map((kind) => (
            <MicrobeGlyph key={kind} kind={kind} size={42} plain />
          ))}
        </Row>
      </Block>
      <Block title="Glyph tiles">
        <Row>
          <GlyphTile
            kind={3}
            size={62}
            glyphSize={42}
            background={mix(color.surfaceRaised, foodSwatch(family, 3).chip, TILE_SHARE)}
            foodColour={foodColours.green}
          />
          <View>
            <GlyphTile
              kind={10}
              size={62}
              glyphSize={42}
              background={mix(color.surfaceRaised, foodSwatch(family, 10).chip, 0.3)}
              foodColour={foodColours.red}
            />
            <NewBadge />
          </View>
          <GlyphTile
            kind={5}
            size={52}
            glyphSize={36}
            shape="circle"
            background={color.surfaceVariant}
            dimmed
          />
        </Row>
      </Block>
      <Block title="Food colours">
        <Row>
          {COLOURS.map((name) => (
            <FoodColourDot key={name} colour={foodColours[name]} />
          ))}
        </Row>
      </Block>
      <Block title="Marks">
        <Row>
          <StarMark size={20} colour={rewardStar} />
          <TickMark size={20} colour={color.text} />
          <TickMark size={20} colour={color.text} variant="set" />
          <ChevronMark size={20} colour={color.text} />
        </Row>
      </Block>
      <Block title="Wave track">
        <HeroCount count={12} title="different plants this week" note="Aim for 30 a week." />
        <WaveTrack ratio={0.4} accessibilityLabel="12 of 30" />
        <WaveTrack ratio={0.7} fill={color.deep} accessibilityLabel="21 of 30" />
      </Block>
      <Block title="Gradient and theme scope">
        <VerticalGradient
          style={{ height: 48, borderRadius: space.md }}
          stops={[
            { offset: 0, colour: color.sky },
            { offset: 1, colour: color.tint },
          ]}
        />
        <ThemeScope progress={1}>
          <BobbingMascot pose="joy" dimension={112} vigour={1} />
        </ThemeScope>
      </Block>
    </View>
  );
}
