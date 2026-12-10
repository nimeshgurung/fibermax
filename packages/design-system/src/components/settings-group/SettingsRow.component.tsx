import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { Icon } from '../../icons';
import type { IconName } from '../../icons';
import { Pressable, Text } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, cornerCurve, radius, size, space } from '../../tokens';
import {
  separatorInset,
  settingsRowGeometry,
  settingsRowLabel,
  settingsRowTraits,
} from './settings-row.utils';
import type { SettingsRowTraits, SettingsRowVariant } from './settings-row.utils';

export type SettingsRowProps = {
  title: string;
  subtitle?: string;
  value?: string;
  icon?: IconName;
  variant?: SettingsRowVariant;
  accessory?: ReactNode;
  onPress?: () => void;
  accessibilityHint?: string;
  expanded?: boolean;
};

type RowContentProps = SettingsRowProps & { traits: SettingsRowTraits };

function IconTile({ name, traits }: { name: IconName; traits: SettingsRowTraits }) {
  const { color } = useTheme();
  return (
    <View
      style={{
        width: settingsRowGeometry.iconTile,
        height: settingsRowGeometry.iconTile,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.sm,
        borderCurve: cornerCurve,
        backgroundColor: color[traits.iconTile],
      }}
    >
      <Icon name={name} size="sm" color={traits.iconColor} />
    </View>
  );
}

function RowText({ title, subtitle, traits }: RowContentProps) {
  return (
    <View style={styles.text}>
      <Text variant="body" color={traits.titleColor}>
        {title}
      </Text>
      {subtitle ? (
        <Text variant="footnote" color="textMuted">
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

function RowContent(props: RowContentProps) {
  const { value, icon, accessory, traits } = props;
  const { color } = useTheme();
  return (
    <>
      {icon ? <IconTile name={icon} traits={traits} /> : null}
      <RowText {...props} />
      {value ? (
        <Text variant="body" color="textMuted">
          {value}
        </Text>
      ) : null}
      {accessory}
      {traits.chevron ? <Icon name="chevron-right" size="sm" color="textMuted" /> : null}
      <View
        style={[
          styles.separator,
          { left: separatorInset(icon !== undefined), backgroundColor: color.outline },
        ]}
      />
    </>
  );
}

export function SettingsRow(props: SettingsRowProps) {
  const { variant = 'navigation', onPress, accessibilityHint, expanded } = props;
  const { color } = useTheme();
  const traits = settingsRowTraits(variant, onPress !== undefined);
  const label = settingsRowLabel([props.title, props.subtitle, props.value]);
  if (traits.pressable) {
    return (
      <Pressable
        feedback="none"
        onPress={onPress}
        accessibilityLabel={label}
        accessibilityHint={accessibilityHint}
        accessibilityState={expanded === undefined ? undefined : { expanded }}
        style={({ pressed }) => [
          styles.row,
          { backgroundColor: pressed ? color.outline : undefined },
        ]}
      >
        <RowContent {...props} traits={traits} />
      </Pressable>
    );
  }
  return (
    <View
      accessible={traits.groupsChildren}
      accessibilityLabel={traits.groupsChildren ? label : undefined}
      style={styles.row}
    >
      <RowContent {...props} traits={traits} />
    </View>
  );
}

const rowStyle: ViewStyle = {
  minHeight: controlHeight.large,
  flexDirection: 'row',
  alignItems: 'center',
  gap: settingsRowGeometry.gap,
  paddingHorizontal: settingsRowGeometry.inset,
  paddingVertical: space.sm,
};

const styles = StyleSheet.create({
  row: rowStyle,
  text: { flex: 1, gap: space.xxxs },
  separator: { position: 'absolute', right: 0, bottom: 0, height: size.hairline },
});
