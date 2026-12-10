import { Card, Chip, Text, foodSwatch, radius, space, useTheme } from '@fibermax/design-system';
import type { Tweak } from '@fibermax/api-contract';
import { View } from 'react-native';
import { foodGroupFamily } from '../onboarding.constants';

type TweakCardProps = {
  tweak: Tweak;
  kept: boolean;
  onToggle: () => void;
};

const TILE = space.xxxl + space.lg;
const SKIPPED_OPACITY = 0.55;

export function TweakCard({ tweak, kept, onToggle }: TweakCardProps) {
  const theme = useTheme();
  const swatch = foodSwatch(theme.family, foodGroupFamily[tweak.group]);
  return (
    <Card elevation={kept ? 'card' : 'flat'} padding="lg">
      <View style={{ flexDirection: 'row', gap: space.md, opacity: kept ? 1 : SKIPPED_OPACITY }}>
        <View
          style={{
            width: TILE,
            height: TILE,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: radius.md,
            backgroundColor: swatch.chip,
          }}
        >
          <Text variant="title3" emphasized ink={swatch.onChip} accessible={false}>
            {tweak.title.charAt(0).toLocaleUpperCase()}
          </Text>
        </View>
        <View style={{ flex: 1, gap: space.xxs }}>
          <Text variant="headline">{tweak.title}</Text>
          <Text variant="footnote" color="textMuted">
            {tweak.why}
          </Text>
        </View>
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: space.md,
        }}
      >
        <Text variant="subheadline" emphasized color="textAccent">
          {`+${tweak.grams} g a day`}
        </Text>
        <Chip label="Keep" selected={kept} onSelectedChange={onToggle} />
      </View>
    </Card>
  );
}
