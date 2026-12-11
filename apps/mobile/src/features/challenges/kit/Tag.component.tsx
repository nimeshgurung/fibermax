import { Text, TickMark, radius } from '@fibermax/design-system';
import Animated from 'react-native-reanimated';
import { useChallengeInk } from './useChallengeInk.hook';
import { useBumpOn } from './usePop.hook';

type TagProps = { label: string; on?: boolean; tick?: boolean; bump?: unknown };

export function Tag({ label, on = false, tick = false, bump }: TagProps) {
  const ink = useChallengeInk();
  const style = useBumpOn(bump);
  const tone = on ? ink.number : ink.theme.color.textMuted;
  return (
    <Animated.View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 5,
          paddingVertical: 6,
          paddingHorizontal: 10,
          borderRadius: radius.full,
          backgroundColor: on ? ink.deepWash : ink.faint,
        },
        style,
      ]}
    >
      {tick ? <TickMark size={13} colour={tone} /> : null}
      <Text variant="caption1" ink={tone} emphasized size={12} leading={14}>
        {label}
      </Text>
    </Animated.View>
  );
}
