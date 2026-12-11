import { useNavigation } from 'expo-router';
import { useEffect, useState } from 'react';

export function useFocused() {
  const navigation = useNavigation();
  const [focused, setFocused] = useState(true);
  useEffect(() => {
    const offFocus = navigation.addListener('focus', () => {
      setFocused(true);
    });
    const offBlur = navigation.addListener('blur', () => {
      setFocused(false);
    });
    return () => {
      offFocus();
      offBlur();
    };
  }, [navigation]);
  return focused;
}
