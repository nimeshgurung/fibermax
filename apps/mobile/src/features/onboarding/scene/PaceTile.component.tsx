import {
  Pressable,
  Text,
  cornerCurve,
  fixedColors,
  hapticForInteraction,
  mix,
  timingConfig,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useScene } from './scene.context';

type PaceTileProps = {
  name: string;
  perWeek: number;
  weeks: string;
  selected: boolean;
  onSelect: () => void;
};

const TILE = { width: 108, height: 148, radius: 26, chosen: 1.05, dot: 10 } as const;
const FILL = { soft: 0.62, deep: 0.72, weeksInk: 0.74, stroke: 0.07, shadow: 0.38 } as const;

function useTileColors(selected: boolean) {
  const { color } = useTheme();
  const chosenFill = mix(color.text, color.deep, FILL.deep);
  return {
    fill: selected ? chosenFill : mix(fixedColors.white, color.soft, FILL.soft),
    stroke: selected ? 'transparent' : withAlpha(color.text, FILL.stroke),
    ink: selected ? fixedColors.white : color.text,
    weeks: selected ? fixedColors.white : mix(fixedColors.white, color.text, FILL.weeksInk),
    dot: selected ? fixedColors.white : color.deep,
    shadow: withAlpha(color.deep, selected ? FILL.shadow : 0),
  };
}

export function PaceTile({ name, perWeek, weeks, selected, onSelect }: PaceTileProps) {
  const { still } = useScene();
  const tint = useTileColors(selected);
  const scale = useSharedValue(selected ? TILE.chosen : 1);
  const scaleStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  useEffect(() => {
    scale.set(
      withTiming(
        selected ? TILE.chosen : 1,
        timingConfig(550, { easing: 'popStrong', reduceMotion: still }),
      ),
    );
  }, [scale, selected, still]);

  return (
    <Animated.View style={scaleStyle}>
      <Pressable
        feedback="card"
        haptic={hapticForInteraction.selectionChange}
        accessibilityRole="radio"
        accessibilityState={{ checked: selected }}
        accessibilityLabel={`${name}: ${perWeek} a week, ${weeks} to 30 g`}
        onPress={onSelect}
        style={{
          width: TILE.width,
          height: TILE.height,
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 10,
          paddingHorizontal: 8,
          paddingBottom: 8,
          borderRadius: TILE.radius,
          borderCurve: cornerCurve,
          borderWidth: 1,
          borderColor: tint.stroke,
          backgroundColor: tint.fill,
          boxShadow: [{ offsetX: 0, offsetY: 10, blurRadius: 16, color: tint.shadow }],
        }}
      >
        <View style={{ flexDirection: 'row', gap: 4, height: TILE.dot, marginBottom: 10 }}>
          {Array.from({ length: perWeek }, (_, dot) => (
            <View
              key={dot}
              style={{
                width: TILE.dot,
                height: TILE.dot,
                borderRadius: TILE.dot / 2,
                backgroundColor: tint.dot,
              }}
            />
          ))}
        </View>
        <Text variant="paceName" ink={tint.ink} align="center">
          {name}
        </Text>
        <View style={{ marginTop: 4 }}>
          <Text variant="paceCount" ink={tint.ink} align="center">{`${perWeek} a week`}</Text>
        </View>
        <View style={{ marginTop: 8 }}>
          <Text
            variant="paceWeeks"
            ink={tint.weeks}
            align="center"
          >{`${weeks.replace('about ', '')}\nto 30 g`}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}
