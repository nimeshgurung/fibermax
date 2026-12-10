import { View } from 'react-native';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { mix } from '../../tokens';

const NUMBER_SHARE = 0.62;
const NUMBER_TAIL = 3.24;

export type HeroCountProps = {
  count: number;
  title: string;
  note: string;
};

export function HeroCount({ count, title, note }: HeroCountProps) {
  const { color } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
      <View style={{ paddingRight: NUMBER_TAIL }}>
        <Text
          variant="hero"
          ink={mix(color.ink, color.deep, NUMBER_SHARE)}
          tabularNumbers
          size={54}
          leading={48.6}
          tracking={-0.04}
        >
          {String(count)}
        </Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text variant="callout" emphasized size={16} leading={19.2}>
          {title}
        </Text>
        <View style={{ marginTop: 2 }}>
          <Text variant="footnote" color="mute" size={13} leading={17.55}>
            {note}
          </Text>
        </View>
      </View>
    </View>
  );
}
