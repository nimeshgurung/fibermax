import {
  Text,
  contrastRatio,
  dayDiscColors,
  fontFamily,
  radius,
  space,
  useTheme,
} from '@fibermax/design-system';
import type { FamilySwatch } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';
import { dayDiscSteps } from './colour-roles.data';
import { formatRatio } from './role-sample.utils';

const CHIP_WIDTH = 92;
const CHIP_HEIGHT = 34;
const MICROBE_SIZE = 40;
const MICROBE_OUTLINE = 3;
const DISC_SIZE = 40;

type LabelledFillProps = {
  width: number;
  height: number;
  fill: string;
  ink: string;
  label: string;
};

function LabelledFill({ width, height, fill, ink, label }: LabelledFillProps) {
  return (
    <View
      style={{
        width,
        height,
        borderRadius: radius.full,
        overflow: 'hidden',
        backgroundColor: fill,
      }}
    >
      <Svg width={width} height={height}>
        <SvgText
          dx={width / 2}
          dy={height / 2 + 5}
          fill={ink}
          fontFamily={fontFamily.extrabold}
          fontSize={14}
          textAnchor="middle"
        >
          {label}
        </SvgText>
      </Svg>
    </View>
  );
}

function SwatchGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: space.sm }}>
      <Text variant="headline">{title}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>{children}</View>
    </View>
  );
}

function ChipSwatch({ swatch, label }: { swatch: FamilySwatch; label: string }) {
  return (
    <View style={{ alignItems: 'center', gap: space.xxxs }}>
      <LabelledFill
        width={CHIP_WIDTH}
        height={CHIP_HEIGHT}
        fill={swatch.chip}
        ink={swatch.onChip}
        label={label}
      />
      <Text variant="caption2" color="textMuted">
        {formatRatio(contrastRatio(swatch.onChip, swatch.chip))}
      </Text>
    </View>
  );
}

function MicrobeSwatch({ swatch }: { swatch: FamilySwatch }) {
  const centre = MICROBE_SIZE / 2;
  return (
    <Svg width={MICROBE_SIZE} height={MICROBE_SIZE}>
      <Circle
        cx={centre}
        cy={centre}
        r={centre - MICROBE_OUTLINE}
        fill={swatch.microbe}
        stroke={swatch.microbeOutline}
        strokeWidth={MICROBE_OUTLINE}
      />
    </Svg>
  );
}

export function FamilySwatches() {
  const { family, palette, scheme } = useTheme();
  return (
    <View style={{ gap: space.xl }}>
      <SwatchGroup title="Food chips">
        {family.families.map((swatch, index) => (
          <ChipSwatch key={swatch.chip} swatch={swatch} label={`Family ${index + 1}`} />
        ))}
        <ChipSwatch swatch={family.nonPlant} label="Not a plant" />
      </SwatchGroup>
      <SwatchGroup title="Microbes">
        {[...family.families, family.nonPlant].map((swatch) => (
          <MicrobeSwatch key={swatch.microbe} swatch={swatch} />
        ))}
      </SwatchGroup>
      <SwatchGroup title="Day discs">
        {dayDiscSteps.map((ratio) => {
          const disc = dayDiscColors(palette, ratio, scheme);
          return (
            <View key={ratio} style={{ alignItems: 'center', gap: space.xxxs }}>
              <LabelledFill
                width={DISC_SIZE}
                height={DISC_SIZE}
                fill={disc.fill}
                ink={disc.onFill}
                label={`${ratio * 30}`}
              />
              <Text variant="caption2" color="textMuted">{`${ratio * 100}%`}</Text>
            </View>
          );
        })}
      </SwatchGroup>
    </View>
  );
}
