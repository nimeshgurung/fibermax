import {
  IconButton,
  Sticker,
  Text,
  fixedColors,
  space,
  controlHeight,
} from '@fibermax/design-system';
import { useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Platform, View, useWindowDimensions } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMeals } from '@/shared/meals';
import { ShutterButton } from './ShutterButton.component';
import { usePlateShot } from './usePlateShot.hook';
import type { ShotStage } from './usePlateShot.hook';
import { Viewfinder } from './Viewfinder.component';
import { closeScreen } from '@/shared/navigation';

const FRAME_ASPECT = 1.13;
const PLATE_SHARE = 0.74;
const CHROME_ALLOWANCE = 240;
const DROP_SHARE = 0.6;
const LARGE_STICKER = (controlHeight.large - space.sm) * 2;

const hints: Readonly<Record<ShotStage, string>> = {
  seeking: 'Fit your plate in the frame',
  found: 'Got it. Tap the shutter.',
  shot: 'Nice. Adding it to today.',
};

export function CameraScreen() {
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const { nextPlate } = useMeals();
  const [plate] = useState(nextPlate);
  const [permission] = useCameraPermissions({ request: Platform.OS !== 'web' });
  const width = window.width - space.lg * 2;
  const height = Math.min(
    width * FRAME_ASPECT,
    window.height - insets.top - insets.bottom - CHROME_ALLOWANCE,
  );
  const shot = usePlateShot(plate, {
    startScale: (width * PLATE_SHARE) / LARGE_STICKER,
    dropDistance: window.height * DROP_SHARE,
  });

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        gap: space.xl,
        paddingTop: insets.top + space.sm,
        paddingBottom: insets.bottom + space.xl,
        backgroundColor: fixedColors.black,
      }}
    >
      <View style={{ alignSelf: 'stretch', paddingHorizontal: space.lg, gap: space.md }}>
        <IconButton
          icon="close"
          variant="secondary"
          accessibilityLabel="Close camera"
          onPress={() => {
            closeScreen();
          }}
        />
        <Text
          variant="headline"
          ink={fixedColors.white}
          align="center"
          accessibilityLiveRegion="polite"
        >
          {hints[shot.stage]}
        </Text>
      </View>
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Viewfinder
          plate={plate}
          shot={shot}
          width={width}
          height={height}
          live={permission?.granted === true && Platform.OS !== 'web'}
        />
        <Animated.View style={[{ position: 'absolute', pointerEvents: 'none' }, shot.stickerStyle]}>
          <Sticker size="large" source={plate.source} accessibilityLabel={plate.label} />
        </Animated.View>
      </View>
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ShutterButton onPress={shot.shoot} disabled={shot.stage === 'shot'} />
      </View>
    </View>
  );
}
