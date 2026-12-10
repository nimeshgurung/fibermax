import { Pressable, Text, size, useTheme, withAlpha } from '@fibermax/design-system';
import type { IconName } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { RowIcon } from './RowIcon.component';
import { settingsPaint, sheetGeometry } from './settings.styles';

type SettingsLineProps = {
  icon: IconName;
  title: string;
  subtitle?: string;
  accessory?: ReactNode;
  separated?: boolean;
  chevron?: boolean;
  quiet?: boolean;
  onPress?: () => void;
  expanded?: boolean;
};

const ROW_PADDING_V = 11;
const ROW_PADDING_H = 14;
const ROW_GAP = 12;
const CHEVRON_RIGHT = 4;

export function Separator({ inset = sheetGeometry.separatorInset }: { inset?: number }) {
  const paint = settingsPaint(useTheme());
  return (
    <View
      style={{
        position: 'absolute',
        left: inset,
        right: 0,
        top: 0,
        height: size.hairline,
        backgroundColor: paint.separator,
      }}
    />
  );
}

const CHEVRON = 8;
const CHEVRON_STROKE = 2.2;

function Chevron() {
  const { color } = useTheme();
  return (
    <View
      style={{
        width: CHEVRON,
        height: CHEVRON,
        marginRight: CHEVRON_RIGHT,
        borderRightWidth: CHEVRON_STROKE,
        borderBottomWidth: CHEVRON_STROKE,
        borderColor: withAlpha(color.ink, 0.3),
        transform: [{ rotate: '-45deg' }],
      }}
    />
  );
}

type LineBodyProps = Pick<
  SettingsLineProps,
  'icon' | 'title' | 'subtitle' | 'accessory' | 'chevron' | 'quiet' | 'separated'
>;

const lineType = {
  plain: { title: 'rowTitle', detail: 'rowDetail' },
  quiet: { title: 'quietTitle', detail: 'quietDetail' },
} as const;

function LineText({ title, subtitle, quiet }: Pick<LineBodyProps, 'title' | 'subtitle' | 'quiet'>) {
  const type = lineType[quiet ? 'quiet' : 'plain'];
  return (
    <View style={styles.text}>
      <Text variant={type.title}>{title}</Text>
      {subtitle ? (
        <Text variant={type.detail} color="mute">
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

function LineBody({ icon, title, subtitle, accessory, chevron, quiet, separated }: LineBodyProps) {
  return (
    <>
      {separated ? <Separator /> : null}
      <RowIcon name={icon} quiet={quiet} />
      <LineText title={title} subtitle={subtitle} quiet={quiet} />
      {accessory}
      {chevron ? <Chevron /> : null}
    </>
  );
}

export function SettingsLine(props: SettingsLineProps) {
  const { onPress, expanded, ...body } = props;
  const paint = settingsPaint(useTheme());
  if (!onPress) {
    return (
      <View style={styles.row}>
        <LineBody {...body} />
      </View>
    );
  }
  return (
    <Pressable
      feedback="none"
      onPress={onPress}
      accessibilityLabel={[body.title, body.subtitle].filter(Boolean).join(', ')}
      accessibilityState={{ expanded }}
      style={({ pressed }) => [styles.row, pressed ? { backgroundColor: paint.rowPressed } : null]}
    >
      <LineBody {...body} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: sheetGeometry.rowMinHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: ROW_GAP,
    paddingVertical: ROW_PADDING_V,
    paddingHorizontal: ROW_PADDING_H,
  },
  text: { flex: 1, minWidth: 0, gap: 2 },
});
