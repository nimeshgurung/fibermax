import { controlHeight, space } from '@fibermax/design-system';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TAB_CHROME_HEIGHT = controlHeight.large + controlHeight.regular + space.giant + space.xl;

export function useTabChromeInset(): number {
  return useSafeAreaInsets().bottom + TAB_CHROME_HEIGHT;
}
