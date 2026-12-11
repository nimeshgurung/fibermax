import { Mascot, mascotSize } from '@fibermax/design-system';
import { useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle, useDerivedValue } from 'react-native-reanimated';
import { markLaunchLanding, useLaunched } from '@/shared/launch';
import { sceneLayout } from '../onboarding.motion';
import { useScene } from './scene.context';
import { SceneBubble } from './SceneBubble.component';

const SIZE = mascotSize.regular;
const LISTEN_TILT = -3;

export function SceneMax() {
  const { width } = useWindowDimensions();
  const { look, sheet, hop, level, maxRef } = useScene();
  const launched = useLaunched();

  const maxStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: sheet.get() - SIZE + sceneLayout.maxFeet }],
  }));

  return (
    <Animated.View
      ref={markLaunchLanding}
      pointerEvents="none"
      style={[
        { position: 'absolute', left: (width - SIZE) / 2, top: 0, opacity: launched ? 1 : 0 },
        maxStyle,
      ]}
    >
      <Mascot
        ref={maxRef}
        pose={look.pose}
        tilt={look.listening ? LISTEN_TILT : 0}
        loudness={level}
        hopHeight={hop}
      />
    </Animated.View>
  );
}

export function SceneSay() {
  const { width } = useWindowDimensions();
  const { look, sheet, hop } = useScene();
  const joyLift = look.pose === 'joy' ? sceneLayout.bubbleJoyLift : 0;

  const bottom = useDerivedValue(
    () =>
      sheet.get() -
      SIZE +
      sceneLayout.maxFeet +
      SIZE * sceneLayout.bubbleLift -
      hop.get() * sceneLayout.bubbleHopShare -
      joyLift,
  );

  return <SceneBubble text={look.line} bottom={bottom} width={width} />;
}
