import { useState } from 'react';
import type { TextLayoutEvent, ViewStyle } from 'react-native';
import { nextBalancedFit } from './balanced-width.utils';
import type { BalancedFit } from './balanced-width.utils';

export function useBalancedWidth(text: string) {
  const [fit, setFit] = useState<BalancedFit>({ text, settled: false });
  const current = fit.text === text ? fit : { text, settled: false };
  const onTextLayout = (event: TextLayoutEvent) => {
    if (current.settled) return;
    setFit(
      nextBalancedFit(
        current,
        event.nativeEvent.lines.map((line) => line.width),
      ),
    );
  };
  const style: ViewStyle = { maxWidth: current.tried };
  return { style, onTextLayout };
}
