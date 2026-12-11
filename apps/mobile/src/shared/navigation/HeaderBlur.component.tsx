import { BlurView } from 'expo-blur';
import { StyleSheet } from 'react-native';

const HEADER_BLUR = 60;

export function HeaderBlur() {
  return <BlurView intensity={HEADER_BLUR} tint="light" style={StyleSheet.absoluteFill} />;
}
