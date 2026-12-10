import {
  Card,
  Icon,
  Popover,
  Pressable,
  Text,
  radius,
  size,
  space,
  usePopoverAnchor,
  useTheme,
} from '@fibermax/design-system';
import { View } from 'react-native';
import { SurfaceDemo } from './SurfaceDemo.component';
import { fibreFoods } from './surfaces-preview.data';
import type { FibreFood } from './surfaces-preview.data';

const TILE = 72;

function FoodTile({ food }: { food: FibreFood }) {
  const { color } = useTheme();
  const { anchorRef, anchor, toggle, close } = usePopoverAnchor();
  return (
    <View ref={anchorRef} collapsable={false} style={{ flex: 1 }}>
      <Pressable
        onPress={toggle}
        accessibilityLabel={food.name}
        accessibilityHint="Shows what its fibre does"
        accessibilityState={{ expanded: anchor !== null }}
        style={{
          height: TILE,
          alignItems: 'center',
          justifyContent: 'center',
          gap: space.xxs,
          borderRadius: radius.lg,
          backgroundColor: color.surfaceVariant,
        }}
      >
        <Icon name={food.icon} size="lg" color="textAccent" />
        <Text variant="footnote" emphasized>
          {food.name}
        </Text>
      </Pressable>
      <Popover anchor={anchor} onDismiss={close} dismissLabel="Close fibre info">
        <Text variant="footnote" color="textAccent" emphasized>
          {food.name}
        </Text>
        <Text variant="callout" emphasized>
          {food.fibre}
        </Text>
        <Text variant="subheadline" color="textMuted">
          {food.effect}
        </Text>
        <View
          style={{ borderTopWidth: size.border, borderColor: color.outline, paddingTop: space.sm }}
        >
          <Text variant="footnote" color="textMuted">
            {food.footnote}
          </Text>
        </View>
      </Popover>
    </View>
  );
}

export function PopoverDemo() {
  return (
    <SurfaceDemo
      title="Popover"
      caption="The fibre info bubble: anchored to the tile with an arrow, flips below when there is no room above, closes on an outside tap or the VoiceOver escape gesture."
    >
      <Card elevation="card">
        <View style={{ flexDirection: 'row', gap: space.sm }}>
          {fibreFoods.map((food) => (
            <FoodTile key={food.name} food={food} />
          ))}
        </View>
      </Card>
    </SurfaceDemo>
  );
}
