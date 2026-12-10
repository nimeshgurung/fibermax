import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Icon } from '../../icons';
import type { IconName } from '../../icons';
import { hapticForInteraction } from '../../interactions';
import { usePrefersReducedMotion } from '../../motion';
import { Pressable, Text } from '../../primitives';
import { useTheme } from '../../theme';
import type { ColorRole } from '../../theme';
import { controlHeight, radius, space } from '../../tokens';
import { SettingsRow, separatorInset } from '../settings-group';
import { revealIn, revealOut } from './inline-confirm.motion';
import { useInlineConfirm } from './useInlineConfirm.hook';

export type InlineConfirmProps = {
  title: string;
  prompt: string;
  confirmLabel: string;
  doneMessage: string;
  onConfirm: () => void;
  cancelLabel?: string;
  subtitle?: string;
  icon?: IconName;
};

type ChoiceProps = {
  label: string;
  onPress: () => void;
  tone: { fill: ColorRole; ink: ColorRole };
  destructive?: boolean;
};

function Choice({ label, onPress, tone, destructive = false }: ChoiceProps) {
  const { color } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      haptic={destructive ? hapticForInteraction.destructiveConfirm : undefined}
      style={{
        minHeight: controlHeight.compact,
        justifyContent: 'center',
        paddingHorizontal: space.lg,
        borderRadius: radius.full,
        backgroundColor: color[tone.fill],
      }}
    >
      <Text variant="subheadline" color={tone.ink} emphasized>
        {label}
      </Text>
    </Pressable>
  );
}

export function InlineConfirm({
  title,
  prompt,
  confirmLabel,
  doneMessage,
  onConfirm,
  cancelLabel = 'Cancel',
  subtitle,
  icon,
}: InlineConfirmProps) {
  const reduceMotion = usePrefersReducedMotion();
  const confirm = useInlineConfirm({ prompt, doneMessage, onConfirm });
  const indent = { paddingLeft: separatorInset(icon !== undefined), paddingRight: space.lg };
  return (
    <View>
      <SettingsRow
        variant="destructive"
        title={title}
        subtitle={subtitle}
        icon={icon}
        onPress={confirm.request}
        expanded={confirm.state === 'asking'}
      />
      {confirm.state === 'asking' ? (
        <Animated.View
          entering={revealIn(reduceMotion)}
          exiting={revealOut(reduceMotion)}
          style={[indent, { gap: space.md, paddingVertical: space.md }]}
        >
          <Text variant="footnote" color="textMuted">
            {prompt}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
            <Choice
              label={confirmLabel}
              onPress={confirm.confirm}
              tone={{ fill: 'danger', ink: 'onDanger' }}
              destructive
            />
            <Choice
              label={cancelLabel}
              onPress={confirm.cancel}
              tone={{ fill: 'surfaceVariant', ink: 'text' }}
            />
          </View>
        </Animated.View>
      ) : null}
      {confirm.state === 'done' ? (
        <Animated.View
          entering={revealIn(reduceMotion)}
          exiting={revealOut(reduceMotion)}
          accessibilityLiveRegion="polite"
          style={[indent, { flexDirection: 'row', gap: space.sm, paddingVertical: space.md }]}
        >
          <Icon name="check" size="md" color="success" />
          <Text variant="subheadline" color="success" emphasized>
            {doneMessage}
          </Text>
        </Animated.View>
      ) : null}
    </View>
  );
}
