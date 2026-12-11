import { Card, Text, withAlpha } from '@fibermax/design-system';
import Animated, { FadeOut, ZoomIn } from 'react-native-reanimated';
import { gutUnlockLines } from '../challenges.data';
import { PillButton } from '../kit/PillButton.component';
import { useChallengeInk } from '../kit/useChallengeInk.hook';

export function UnlockCard({
  name,
  top,
  onClose,
}: {
  name: string;
  top: number;
  onClose: () => void;
}) {
  const ink = useChallengeInk();
  return (
    <Animated.View
      entering={ZoomIn.springify().damping(14)}
      exiting={FadeOut.duration(220)}
      accessibilityViewIsModal
      style={{ position: 'absolute', zIndex: 25, left: 24, right: 24, top }}
    >
      <Card
        style={{
          paddingTop: 24,
          paddingHorizontal: 22,
          paddingBottom: 20,
          borderRadius: 32,
          alignItems: 'center',
        }}
      >
        <Text
          variant="caption1"
          emphasized
          ink={ink.number}
          size={12.5}
          leading={13}
          tracking={0.04}
        >
          UNLOCKED TOGETHER
        </Text>
        <Text variant="title1" align="center" size={30} leading={31.5} tracking={-0.02}>
          {name}
        </Text>
        <Text
          variant="subheadline"
          align="center"
          ink={withAlpha(ink.ink, 0.74)}
          size={14.5}
          leading={20.3}
        >
          {gutUnlockLines[name] ?? ''}
        </Text>
        <Animated.View style={{ marginTop: 16 }}>
          <PillButton label="Lovely" tall onPress={onClose} />
        </Animated.View>
      </Card>
    </Animated.View>
  );
}
