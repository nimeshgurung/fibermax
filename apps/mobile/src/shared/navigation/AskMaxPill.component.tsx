import { Pressable, Text, springConfig, useTheme } from '@fibermax/design-system';
import { router, usePathname } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useDerivedValue, withSpring } from 'react-native-reanimated';
import { askMicDisc, askPillGeometry, askPillGlass } from './ask-pill.styles';
import { MicGlyph } from './MicGlyph.component';
import { setAskPillMini, tabChrome } from './tab-chrome.store';

const LABEL_SLIDE = 10;
const REST_WIDTH = 170;
const collapseSpring = springConfig('pillMini');
const expandSpring = springConfig('pillUnmini');

function useMiniStyles(restWidth: number) {
  const progress = useDerivedValue(() => {
    const target = tabChrome.mini.get();
    return withSpring(target, target ? collapseSpring : expandSpring);
  });
  const shape = useAnimatedStyle(() => {
    const p = progress.get();
    return { width: restWidth + (askPillGeometry.height - restWidth) * p };
  });
  const label = useAnimatedStyle(() => ({
    opacity: 1 - Math.min(1, progress.get() * 2),
    transform: [{ translateX: -LABEL_SLIDE * progress.get() }],
  }));
  return { shape, label };
}

const pillHidden = (path: string) => path === '/ask-max' || path.startsWith('/challenges/');

export function AskMaxPill() {
  const theme = useTheme();
  const asking = pillHidden(usePathname());
  const [labelWidth, setLabelWidth] = useState(0);
  const restWidth = labelWidth
    ? Math.round(askPillGeometry.textLeft + labelWidth + askPillGeometry.restPad)
    : REST_WIDTH;
  const mini = useMiniStyles(restWidth);
  return (
    <View
      pointerEvents={asking ? 'none' : 'box-none'}
      style={{
        opacity: asking ? 0 : 1,
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: askPillGeometry.bottom,
        alignItems: 'center',
      }}
    >
      <Animated.View
        style={[
          {
            height: askPillGeometry.height,
            borderRadius: askPillGeometry.height / 2,
            ...askPillGlass(theme),
          },
          mini.shape,
        ]}
      >
        <Pressable
          feedback="pill"
          accessibilityLabel="Ask Max"
          accessibilityHint="Ask a question about fibre"
          onPress={() => {
            setAskPillMini(false);
            router.push('/ask-max');
          }}
          style={{ flex: 1, borderRadius: askPillGeometry.height / 2 }}
        >
          <View
            style={[
              StyleSheet.absoluteFill,
              { borderRadius: askPillGeometry.height / 2, overflow: 'hidden' },
            ]}
          >
            <Animated.View
              style={[
                { position: 'absolute', left: askPillGeometry.textLeft },
                styles.label,
                mini.label,
              ]}
            >
              <Text
                variant="pillLabel"
                ink={theme.color.ink}
                numberOfLines={1}
                onLayout={(event) => {
                  setLabelWidth(event.nativeEvent.layout.width);
                }}
              >
                Ask Max
              </Text>
            </Animated.View>
          </View>
          <View style={askMicDisc(theme)}>
            <MicGlyph />
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { top: 0, bottom: 0, justifyContent: 'center' },
});
