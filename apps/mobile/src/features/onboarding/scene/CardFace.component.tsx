import type { Tweak } from '@fibermax/api-contract';
import { Text, fixedColors, mix, useTheme } from '@fibermax/design-system';
import { View } from 'react-native';
import { TweakTile } from './TweakTile.component';

const WHY_INK = 0.66;

type FaceProps = { tweak: Tweak; ink: string; skipped: boolean };

export function FullFace({ tweak, ink, skipped }: FaceProps) {
  const { color } = useTheme();
  return (
    <View
      style={{
        width: 350,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 13,
        paddingTop: 16,
        paddingBottom: 16,
        paddingLeft: 14,
        paddingRight: 18,
      }}
    >
      <TweakTile tweak={tweak} size="full" />
      <View style={{ flex: 1, paddingTop: 2, gap: 4 }}>
        <Text variant="cardTitle" color="text">
          {tweak.title}
        </Text>
        <Text variant="cardWhy" ink={mix(fixedColors.white, color.text, WHY_INK)}>
          {tweak.why}
        </Text>
      </View>
      <View style={{ paddingTop: 2 }}>
        <Text variant="cardGrams" ink={skipped ? color.textMuted : ink}>
          {skipped ? 'Skipped' : `+${tweak.grams} g`}
        </Text>
      </View>
    </View>
  );
}

export function MiniFace({ tweak, ink }: Omit<FaceProps, 'skipped'>) {
  return (
    <View
      style={{
        height: 44,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingLeft: 7,
        paddingRight: 16,
      }}
    >
      <TweakTile tweak={tweak} size="mini" />
      <Text variant="miniTitle" color="text" numberOfLines={1}>
        {tweak.title}
      </Text>
      <Text variant="miniTitle" ink={ink}>{`+${tweak.grams} g`}</Text>
    </View>
  );
}
