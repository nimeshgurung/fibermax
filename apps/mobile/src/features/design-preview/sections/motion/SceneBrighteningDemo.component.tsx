import {
  Text,
  createTheme,
  radius,
  space,
  useMoodColor,
  useMoodProgress,
  useTheme,
} from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { DemoCard } from './DemoCard.component';
import { PreviewButton } from './PreviewButton.component';
import { sceneTargets } from './motion-preview.data';

const SCENE_HEIGHT = 120;
const SUN = 56;
const SWATCH_ROLES = ['background', 'backgroundDeep', 'primary', 'primaryStrong'] as const;

function EasedScene({ target }: { target: number }) {
  const progress = useMoodProgress(target);
  const page = useMoodColor(progress, 'background');
  const ground = useMoodColor(progress, 'backgroundDeep');
  const brand = useMoodColor(progress, 'primary');
  const deep = useMoodColor(progress, 'primaryStrong');
  const pageStyle = useAnimatedStyle(() => ({ backgroundColor: page.get() }));
  const groundStyle = useAnimatedStyle(() => ({ backgroundColor: ground.get() }));
  const sunStyle = useAnimatedStyle(() => ({
    backgroundColor: brand.get(),
    borderColor: deep.get(),
  }));
  return (
    <Animated.View
      style={[
        { height: SCENE_HEIGHT, borderRadius: radius.md, overflow: 'hidden', padding: space.md },
        pageStyle,
      ]}
    >
      <Animated.View
        style={[
          { width: SUN, height: SUN, borderRadius: radius.full, borderWidth: space.xxs },
          sunStyle,
        ]}
      />
      <Animated.View
        style={[
          { position: 'absolute', left: 0, right: 0, bottom: 0, height: space.xxl },
          groundStyle,
        ]}
      />
    </Animated.View>
  );
}

function JumpingSwatches({ target }: { target: number }) {
  const { palette } = useTheme();
  const jumped = createTheme(palette.name, target).color;
  return (
    <View style={{ flexDirection: 'row', gap: space.xxs }}>
      {SWATCH_ROLES.map((role) => (
        <View
          key={role}
          style={{
            flex: 1,
            height: space.xl,
            borderRadius: radius.xs,
            backgroundColor: jumped[role],
          }}
        />
      ))}
    </View>
  );
}

export function SceneBrighteningDemo() {
  const [target, setTarget] = useState(0);
  return (
    <DemoCard
      title="Scene brightens"
      caption="Theme progress eases toward the logged fibre at 2.2 per second, so every colour blends instead of jumping. The strip below shows the same change without easing."
    >
      <EasedScene target={target} />
      <Text variant="caption1" color="textMuted">
        Without easing
      </Text>
      <JumpingSwatches target={target} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
        {sceneTargets.map((option) => (
          <PreviewButton
            key={option.label}
            label={option.label}
            selected={option.value === target}
            onPress={() => {
              setTarget(option.value);
            }}
          />
        ))}
      </View>
    </DemoCard>
  );
}
