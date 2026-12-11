import { Pressable, Text, TickMark, fixedColors, useTheme } from '@fibermax/design-system';
import { View } from 'react-native';
import { askMicDisc, askPillGlass } from '@/shared/navigation';
import { PlusMark } from './Marks.component';

export type CtaProps = { label: string; done?: boolean; onPress: () => void };

const HEIGHT = 52;
const BOTTOM = 98;

export function PageCta({ label, done = false, onPress }: CtaProps) {
  const theme = useTheme();
  return (
    <View
      pointerEvents="box-none"
      style={{ position: 'absolute', zIndex: 19, left: 0, right: 0, bottom: BOTTOM }}
    >
      <Pressable
        feedback="pill"
        haptic="impactLight"
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled: done }}
        disabled={done}
        onPress={onPress}
        style={{
          alignSelf: 'center',
          height: HEIGHT,
          paddingLeft: 56,
          paddingRight: 22,
          justifyContent: 'center',
          borderRadius: HEIGHT / 2,
          opacity: done ? 0.55 : 1,
          ...askPillGlass(theme),
        }}
      >
        <View style={askMicDisc(theme)}>
          {done ? (
            <TickMark size={21} colour={fixedColors.white} />
          ) : (
            <PlusMark size={21} colour={fixedColors.white} />
          )}
        </View>
        <Text variant="pillLabel" ink={theme.color.ink} numberOfLines={1}>
          {label}
        </Text>
      </Pressable>
    </View>
  );
}
