import { BlurView } from 'expo-blur';
import { StyleSheet } from 'react-native';
import { headerMetrics } from './header.constants';

export function HeaderBlur() {
  return <BlurView intensity={headerMetrics.blur} tint="light" style={StyleSheet.absoluteFill} />;
}
