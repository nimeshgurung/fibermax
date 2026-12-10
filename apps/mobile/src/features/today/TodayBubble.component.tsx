import { Text, fixedColors, sceneColors, withAlpha } from '@fibermax/design-system';
import { StyleSheet, View } from 'react-native';
import { useSceneInk } from './useSceneInk.hook';

const TAIL = 14;
const SHADOW_ALPHA = 0.12;

export function TodayBubble({ text }: { text: string }) {
  const ink = useSceneInk();
  return (
    <View accessibilityLiveRegion="polite" style={styles.box}>
      <Text variant="bubble" ink={ink.ink} numberOfLines={1}>
        {text}
      </Text>
      <View style={styles.tailRow}>
        <View style={styles.tail} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    paddingVertical: 11,
    paddingHorizontal: 15,
    borderRadius: 18,
    backgroundColor: fixedColors.white,
    boxShadow: [
      {
        offsetX: 0,
        offsetY: 8,
        blurRadius: 22,
        color: withAlpha(sceneColors.warmShadow, SHADOW_ALPHA),
      },
    ],
  },
  tailRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -TAIL / 2 + 1,
    alignItems: 'center',
  },
  tail: {
    width: TAIL,
    height: TAIL,
    borderRadius: 3,
    backgroundColor: fixedColors.white,
    transform: [{ rotate: '45deg' }],
  },
});
