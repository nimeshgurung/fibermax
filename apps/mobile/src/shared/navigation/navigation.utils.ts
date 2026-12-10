import { router } from 'expo-router';
import type { NavigationAction } from './navigation.types';

export function runNavigationAction(action: NavigationAction): void {
  if (action.mode === 'back') {
    router.back();
    return;
  }
  if (action.mode === 'replace') {
    router.replace(action.href);
    return;
  }
  if (action.mode === 'dismissTo') {
    router.dismissTo(action.href);
    return;
  }
  router.push(action.href);
}
