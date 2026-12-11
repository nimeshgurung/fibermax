import { Card, Text } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { KindTile } from '../kit/KindTile.component';
import { Tag } from '../kit/Tag.component';
import type { HubItem } from './hub.data';

type HubCardProps = { item: HubItem; joined: boolean; preview: ReactNode; onOpen: () => void };

export function HubCard({ item, joined, preview, onOpen }: HubCardProps) {
  return (
    <Card
      onPress={onOpen}
      accessibilityLabel={`${item.title}. ${item.pitch}`}
      accessibilityHint={joined ? 'Joined' : item.kindLabel}
      style={{ paddingTop: 20, paddingHorizontal: 18, paddingBottom: 18 }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <KindTile kind={item.kind} />
        <View style={{ flex: 1 }}>
          <Text variant="title3" emphasized size={20} leading={23} tracking={-0.01}>
            {item.title}
          </Text>
        </View>
        <Tag label={joined ? 'Joined' : item.kindLabel} on={joined} tick={joined} />
      </View>
      <View style={{ marginTop: 8 }}>
        <Text variant="subheadline" color="textMuted" size={14} leading={19.6}>
          {item.pitch}
        </Text>
      </View>
      <View style={{ marginTop: 14 }}>{preview}</View>
    </Card>
  );
}
