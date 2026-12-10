import {
  Figtree_500Medium,
  Figtree_600SemiBold,
  Figtree_700Bold,
  Figtree_800ExtraBold,
  Figtree_900Black,
  useFonts,
} from '@expo-google-fonts/figtree';
import { NoticeProvider, ThemeProvider, fontFamily } from '@fibermax/design-system';
import type { FontWeightToken } from '@fibermax/design-system';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootStack } from '@/shared/navigation';

void SplashScreen.preventAutoHideAsync();

const fullHeight = { flex: 1 } as const;

const figtreeFaces = {
  [fontFamily.medium]: Figtree_500Medium,
  [fontFamily.semibold]: Figtree_600SemiBold,
  [fontFamily.bold]: Figtree_700Bold,
  [fontFamily.extrabold]: Figtree_800ExtraBold,
  [fontFamily.black]: Figtree_900Black,
} satisfies Record<(typeof fontFamily)[FontWeightToken], number>;

export default function RootLayout() {
  const [fontsLoaded] = useFonts(figtreeFaces);

  useEffect(() => {
    if (fontsLoaded) void SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={fullHeight}>
      <SafeAreaProvider>
        <ThemeProvider initialSchemePreference="light">
          <NoticeProvider>
            <RootStack />
          </NoticeProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
