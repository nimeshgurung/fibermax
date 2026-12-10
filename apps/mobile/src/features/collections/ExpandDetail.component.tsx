import { timingConfig, usePrefersReducedMotion } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

type ExpandDetailProps = { open: boolean; children: ReactNode };

export function ExpandDetail({ open, children }: ExpandDetailProps) {
  const reduceMotion = usePrefersReducedMotion();
  const [measured, setMeasured] = useState(0);
  const [content, setContent] = useState<ReactNode>(children);
  const height = useSharedValue(0);
  if (open && content !== children) setContent(children);
  useEffect(() => {
    const target = open ? measured : 0;
    height.set(withTiming(target, timingConfig('expand', { easing: 'sheet', reduceMotion })));
  }, [height, measured, open, reduceMotion]);
  const style = useAnimatedStyle(() => ({ height: height.get() }));
  return (
    <Animated.View accessibilityLiveRegion="polite" style={[{ overflow: 'hidden' }, style]}>
      <View
        style={{ position: 'absolute', left: 0, right: 0, top: 0 }}
        onLayout={(event) => {
          setMeasured(event.nativeEvent.layout.height);
        }}
      >
        {content}
      </View>
    </Animated.View>
  );
}
