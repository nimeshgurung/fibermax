import { router } from 'expo-router';
import type { NavigationAction } from './navigation.types';

export function closeScreen(): void {
  if (router.canGoBack()) {
    router.back();
    return;
  }
  router.replace('/');
}

export function runNavigationAction(action: NavigationAction): void {
  if (action.mode === 'back') {
    closeScreen();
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
