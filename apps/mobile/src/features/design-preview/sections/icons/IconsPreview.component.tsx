import { Icon, Text, iconWeight, layout, space } from '@fibermax/design-system';
import type { ColorRoles, IconWeight } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { View } from 'react-native';
import { ChoiceRow } from './ChoiceRow.component';
import { IconColorRoles, IconGrid, IconSizeTable, TabIconStates } from './IconSamples.component';

const WEIGHTS = Object.keys(iconWeight) as IconWeight[];
const COLORS: readonly (keyof ColorRoles)[] = ['text', 'textMuted', 'primaryStrong', 'primary'];
const STATES = ['not selected', 'selected'] as const;

function Group({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <View style={{ gap: space.sm }}>
      <Text variant="headline">{title}</Text>
      {note ? (
        <Text variant="footnote" color="textMuted">
          {note}
        </Text>
      ) : null}
      {children}
    </View>
  );
}

export function IconsPreview() {
  const [weight, setWeight] = useState<IconWeight>('regular');
  const [color, setColor] = useState<keyof ColorRoles>('text');
  const [state, setState] = useState<(typeof STATES)[number]>('not selected');
  const look = { weight, color, selected: state === 'selected' };
  return (
    <View style={{ gap: layout.sectionGap }}>
      <View style={{ gap: space.md }}>
        <ChoiceRow label="Weight" options={WEIGHTS} value={weight} onChange={setWeight} />
        <ChoiceRow label="Colour" options={COLORS} value={color} onChange={setColor} />
        <ChoiceRow label="State" options={STATES} value={state} onChange={setState} />
      </View>
      <Group title="Every icon" note="Shown at xl with the weight, colour and state above.">
        <IconGrid look={look} />
      </Group>
      <Group
        title="Tab icons"
        note="Tab size, not selected in textMuted, selected in primaryStrong."
      >
        <TabIconStates weight={weight} />
      </Group>
      <Group title="Colour roles">
        <IconColorRoles weight={weight} />
      </Group>
      <Group
        title="Sizes"
        note="Strokes thicken slightly as icons shrink so small ones stay legible."
      >
        <IconSizeTable look={look} />
      </Group>
      <Group
        title="Screen readers"
        note="Icons are hidden from VoiceOver unless they carry a label. The gear here announces Settings."
      >
        <View style={{ flexDirection: 'row', gap: space.xl }}>
          <Icon name="gear" weight={weight} accessibilityLabel="Settings" />
          <Icon name="star" weight={weight} />
        </View>
      </Group>
    </View>
  );
}
