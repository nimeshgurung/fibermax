import { toQR } from 'toqr';
import { describe, expect, it } from 'vitest';
import { APP_URL, EXPO_GO_STORES } from './get-app.constants';
import { isPhone, qrShape } from './get-app.utils';

const IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 26_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1';
const ANDROID =
  'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36';
const MAC =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15';

describe('getting the app', () => {
  it('opens the hosted app in Expo Go', () => {
    expect(APP_URL).toBe('exps://fibermax-app.zomdu-web.workers.dev');
    expect(EXPO_GO_STORES.map((store) => store.href)).toEqual([
      'https://apps.apple.com/app/expo-go/id982107779',
      'https://play.google.com/store/apps/details?id=host.exp.exponent',
    ]);
  });

  it('links straight to the app on phones and tablets, and shows a code on computers', () => {
    expect(isPhone(IPHONE, 5)).toBe(true);
    expect(isPhone(ANDROID, 5)).toBe(true);
    expect(isPhone(MAC, 5)).toBe(true);
    expect(isPhone(MAC, 0)).toBe(false);
  });

  it('draws one square for every dark cell of the code', () => {
    const cells = toQR(APP_URL);
    const { size, path } = qrShape(APP_URL);
    expect(size * size).toBe(cells.length);
    expect(path.split('h1v1h-1z').length - 1).toBe(cells.filter(Boolean).length);
    expect(path.startsWith('M0 0h1v1h-1z')).toBe(true);
  });
});
