import {
  Text,
  ambientDuration,
  approachRate,
  duration,
  radius,
  space,
  stagger,
  useTheme,
} from '@fibermax/design-system';
import { View } from 'react-native';
import { DemoCard } from './DemoCard.component';

const LONGEST = Math.max(...Object.values(duration));

function ValueList({ title, entries }: { title: string; entries: readonly string[] }) {
  return (
    <View style={{ gap: space.xxxs }}>
      <Text variant="subheadline">{title}</Text>
      <Text variant="footnote" color="textMuted">
        {entries.join('  ·  ')}
      </Text>
    </View>
  );
}

export function TimingScales() {
  const { color } = useTheme();
  return (
    <DemoCard
      title="Durations"
      caption="Brief by default; longer only for travel across the screen and celebrations."
    >
      {Object.entries(duration).map(([name, value]) => (
        <View key={name} style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
          <View style={{ width: 128 }}>
            <Text variant="footnote" color="textMuted">{`${name} ${value} ms`}</Text>
          </View>
          <View
            style={{
              flex: value / LONGEST,
              height: space.sm,
              borderRadius: radius.full,
              backgroundColor: color.primary,
            }}
          />
          <View style={{ flex: 1 - value / LONGEST }} />
        </View>
      ))}
      <ValueList
        title="Ambient loops"
        entries={Object.entries(ambientDuration).map(([name, value]) => `${name} ${value} ms`)}
      />
      <ValueList
        title="Stagger"
        entries={Object.entries(stagger).map(([name, value]) => `${name} ${value} ms`)}
      />
      <ValueList
        title="Approach rates"
        entries={Object.entries(approachRate).map(([name, value]) => `${name} ${value}/s`)}
      />
    </DemoCard>
  );
}
