import { useEffect } from 'react';
import { Keyboard } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

export function useKeyboardCeiling(height: number, room: number) {
  const ceiling = useSharedValue(height);
  useEffect(() => {
    const shown = Keyboard.addListener('keyboardWillShow', (event) => {
      ceiling.set(height - event.endCoordinates.height - room);
    });
    const hidden = Keyboard.addListener('keyboardWillHide', () => {
      ceiling.set(height);
    });
    return () => {
      shown.remove();
      hidden.remove();
    };
  }, [ceiling, height, room]);
  return ceiling;
}
