import {
  ImpactFeedbackStyle,
  NotificationFeedbackType,
  impactAsync,
  notificationAsync,
  selectionAsync,
} from 'expo-haptics';
import { Platform } from 'react-native';
import type { HapticName } from './haptics.types';

const players: Record<HapticName, () => Promise<void>> = {
  selection: () => selectionAsync(),
  impactLight: () => impactAsync(ImpactFeedbackStyle.Light),
  impactMedium: () => impactAsync(ImpactFeedbackStyle.Medium),
  impactHeavy: () => impactAsync(ImpactFeedbackStyle.Heavy),
  success: () => notificationAsync(NotificationFeedbackType.Success),
  warning: () => notificationAsync(NotificationFeedbackType.Warning),
  error: () => notificationAsync(NotificationFeedbackType.Error),
};

const ignoreUnavailableHaptics = () => undefined;

export function playHaptic(name: HapticName): void {
  if (Platform.OS === 'web') return;
  players[name]().catch(ignoreUnavailableHaptics);
}
