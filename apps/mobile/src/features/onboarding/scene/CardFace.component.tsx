import type { Tweak } from '@fibermax/api-contract';
import { Checkbox, Text, fixedColors, mix, useTheme } from '@fibermax/design-system';
import { View } from 'react-native';
import { TweakTile } from './TweakTile.component';

const WHY_INK = 0.66;
const GRAMS_WIDTH = 76;
const SKIPPED_FADE = 0.45;
const CHECK_NUDGE = -9;

type FaceProps = {
  tweak: Tweak;
  ink: string;
  skipped: boolean;
  toggleable: boolean;
  onToggle: () => void;
};

export function FullFace({ tweak, ink, skipped, toggleable, onToggle }: FaceProps) {
  const { color } = useTheme();
  const fade = skipped ? SKIPPED_FADE : 1;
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
      <View style={{ opacity: fade }}>
        <TweakTile tweak={tweak} size="full" />
      </View>
      <View style={{ flex: 1, paddingTop: 2, gap: 4, opacity: fade }}>
        <Text variant="cardTitle" color="text">
          {tweak.title}
        </Text>
        <Text variant="cardWhy" ink={mix(fixedColors.white, color.text, WHY_INK)}>
          {tweak.why}
        </Text>
      </View>
      <View style={{ width: GRAMS_WIDTH, paddingTop: 2, alignItems: 'flex-end' }}>
        <Text variant="cardGrams" ink={skipped ? color.textMuted : ink}>
          {`+${tweak.grams} g`}
        </Text>
        <View style={{ marginRight: CHECK_NUDGE }}>
          <Checkbox
            value={!skipped}
            onValueChange={onToggle}
            accessibilityLabel={tweak.title}
            accessibilityHint="Adds this swap to your plan, or leaves it out"
            tint={ink}
            disabled={!toggleable}
          />
        </View>
      </View>
    </View>
  );
}

export function MiniFace({ tweak, ink }: Pick<FaceProps, 'tweak' | 'ink'>) {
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
