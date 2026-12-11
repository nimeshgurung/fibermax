import * as SplashScreen from 'expo-splash-screen';
import { splashBeats } from './splash.motion';

export function holdNativeSplash() {
  void SplashScreen.preventAutoHideAsync();
  SplashScreen.setOptions({ fade: true, duration: splashBeats.nativeFade });
}
