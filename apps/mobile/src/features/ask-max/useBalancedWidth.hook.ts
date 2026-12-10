import { useState } from 'react';
import type { TextLayoutEvent, ViewStyle } from 'react-native';

type Fit = { text: string; lines?: number; tried?: number; kept?: number; settled: boolean };

export function useBalancedWidth(text: string) {
  const [fit, setFit] = useState<Fit>({ text, settled: false });
  const current = fit.text === text ? fit : { text, settled: false };
  const onTextLayout = (event: TextLayoutEvent) => {
    if (current.settled) return;
    const { lines } = event.nativeEvent;
    const count = current.lines ?? lines.length;
    if (lines.length > count) {
      setFit({ ...current, tried: current.kept, settled: true });
      return;
    }
    const widest = Math.max(...lines.map((line) => line.width));
    setFit({ text, lines: count, kept: current.tried, tried: widest - 1, settled: count < 2 });
  };
  const style: ViewStyle = { maxWidth: current.tried };
  return { style, onTextLayout };
}
