import { Text, mix, radius, useTheme, withAlpha } from '@fibermax/design-system';
import { View } from 'react-native';

const FILL_SHARE = 0.1;

type DetailBoxProps = {
  hue: string;
  title: string;
  science?: string;
  lines: readonly { text: string; muted: boolean }[];
  chips?: readonly string[];
};

export function DetailBox({ hue, title, science, lines, chips }: DetailBoxProps) {
  const { color } = useTheme();
  return (
    <View
      style={{
        marginTop: 16,
        paddingTop: 14,
        paddingHorizontal: 16,
        paddingBottom: 15,
        borderRadius: 20,
        backgroundColor: mix(color.surfaceRaised, hue, FILL_SHARE),
      }}
    >
      <View style={{ marginBottom: 3 }}>
        <Text variant="subheadline" emphasized size={15} leading={18.75}>
          {title}
          {science ? (
            <Text variant="subheadline" color="mute" italic size={15} leading={18.75}>
              {` ${science}`}
            </Text>
          ) : null}
        </Text>
      </View>
      {lines.map((line, index) => (
        <View key={line.text} style={{ marginTop: index ? 6 : 0 }}>
          <Text variant="footnote" color={line.muted ? 'mute' : 'text'} size={13.5} leading={19.17}>
            {line.text}
          </Text>
        </View>
      ))}
      {chips?.length ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 9 }}>
          {chips.map((chip) => (
            <View
              key={chip}
              style={{
                paddingVertical: 6,
                paddingHorizontal: 10,
                borderRadius: radius.full,
                backgroundColor: color.surfaceRaised,
                boxShadow: [
                  {
                    offsetX: 0,
                    offsetY: 0,
                    blurRadius: 0,
                    spreadDistance: 1,
                    color: withAlpha(color.ink, 0.09),
                  },
                ],
              }}
            >
              <Text variant="caption1" size={12} leading={12}>
                {chip}
              </Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}
