import { View, useWindowDimensions } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../../icons';
import { Pressable, Text } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, layout, radius, space } from '../../tokens';
import { surfaceShadow } from '../surface-shadow';
import type { QueuedNotice } from './notice.utils';
import { useNoticeLifecycle } from './useNoticeLifecycle.hook';

type NoticePillProps = {
  notice: QueuedNotice;
  onHidden: () => void;
};

export function NoticePill({ notice, onHidden }: NoticePillProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const top = insets.top + space.xxs;
  const lifecycle = useNoticeLifecycle(notice, top + controlHeight.large, onHidden);
  return (
    <Animated.View
      style={[
        { position: 'absolute', top, left: 0, right: 0, alignItems: 'center' },
        lifecycle.style,
      ]}
      pointerEvents="box-none"
    >
      <Pressable
        feedback="button"
        onPress={lifecycle.hide}
        accessibilityLabel={lifecycle.spoken}
        accessibilityHint="Dismisses the notice"
        accessibilityLiveRegion="polite"
        style={{
          maxWidth: window.width - layout.screenGutter * 2,
          minHeight: controlHeight.regular,
          flexDirection: 'row',
          alignItems: 'center',
          gap: space.sm,
          paddingVertical: space.xs,
          paddingLeft: notice.icon ? space.xs : space.lg,
          paddingRight: space.lg,
          borderRadius: radius.full,
          backgroundColor: theme.color.text,
          boxShadow: surfaceShadow('floating', theme),
        }}
      >
        {notice.icon ? (
          <View
            style={{
              width: controlHeight.compact,
              height: controlHeight.compact,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: radius.full,
              backgroundColor: theme.color.primary,
            }}
          >
            <Icon name={notice.icon} size="md" color="onPrimary" />
          </View>
        ) : null}
        <View style={{ flexShrink: 1 }}>
          <Text variant="subheadline" color="background" emphasized numberOfLines={2}>
            {notice.message}
          </Text>
        </View>
        {notice.detail ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.xxs }}>
            <Icon name="check" size="sm" color="background" />
            <Text variant="footnote" color="background">
              {notice.detail}
            </Text>
          </View>
        ) : null}
      </Pressable>
    </Animated.View>
  );
}
