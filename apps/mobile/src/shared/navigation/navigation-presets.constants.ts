import { duration } from '@fibermax/design-system';
import type { NativeStackNavigationOptions } from 'expo-router';
import type { TabsScreenOptions } from 'expo-router/js-tabs';

const chromeless = { headerShown: false } as const;

export const stackPresets = {
  push: { ...chromeless, animation: 'default', gestureEnabled: true },
  root: { ...chromeless, animation: 'fade', gestureEnabled: false },
  sheet: {
    ...chromeless,
    presentation: 'formSheet',
    sheetAllowedDetents: [0.5, 1],
    sheetGrabberVisible: true,
    gestureEnabled: true,
  },
  fullScreenCover: { ...chromeless, presentation: 'fullScreenModal', gestureEnabled: false },
  overlay: {
    ...chromeless,
    presentation: 'transparentModal',
    animation: 'fade',
    gestureEnabled: false,
    contentStyle: { backgroundColor: 'transparent' },
  },
} as const satisfies Record<string, NativeStackNavigationOptions>;

export const tabPreset = {
  headerShown: false,
  animation: 'fade',
  transitionSpec: { animation: 'timing', config: { duration: duration.quick } },
} as const satisfies TabsScreenOptions;
