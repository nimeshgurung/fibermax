import { router } from 'expo-router';

export function closeScreen(): void {
  if (router.canGoBack()) {
    router.back();
    return;
  }
  router.replace('/');
}
