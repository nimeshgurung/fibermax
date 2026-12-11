import { describe, expect, it } from 'vitest';
import { buildManifest, manifestHeaders, placeManifest, platformOf, withLoadingScreen } from '.';
import type { ExportedFile } from '.';

const bundle: ExportedFile = {
  path: '_expo/static/js/ios/entry-abc.js',
  ext: 'js',
  sha256: 'bundle-sha',
  md5: 'bundle-md5',
};

const picture: ExportedFile = {
  path: 'assets/5f1e',
  ext: 'webp',
  sha256: 'picture-sha',
  md5: '5f1e',
};

const font: ExportedFile = { path: 'assets/9a0c', ext: 'TTF', sha256: 'font-sha', md5: '9a0c' };

const input = {
  id: '7f6c1d64-0000-4000-8000-000000000000',
  createdAt: '2026-12-11T12:00:00.000Z',
  sdkVersion: '58.0.0',
  scopeKey: '@anonymous/fibermax-test',
  appConfig: { name: 'FiberMax', sdkVersion: '58.0.0' },
  bundle,
  assets: [picture, font, { path: 'assets/77aa', ext: 'bin', sha256: 'x', md5: '77aa' }],
};

const manifest = buildManifest(input);

describe('app manifest', () => {
  it('targets the Expo Go runtime for the SDK', () => {
    expect(manifest.runtimeVersion).toBe('exposdk:58.0.0');
    expect(manifest.extra.expoClient).toEqual({ name: 'FiberMax', sdkVersion: '58.0.0' });
    expect(manifest.extra.scopeKey).toBe('@anonymous/fibermax-test');
  });

  it('launches the plain JavaScript bundle by its hashes', () => {
    expect(manifest.launchAsset).toEqual({
      hash: 'bundle-sha',
      key: 'bundle-md5',
      contentType: 'application/javascript',
      url: '/_expo/static/js/ios/entry-abc.js',
    });
  });

  it('lists every asset with its type and extension', () => {
    expect(
      manifest.assets.map((asset) => [asset.key, asset.contentType, asset.fileExtension]),
    ).toEqual([
      ['5f1e', 'image/webp', '.webp'],
      ['9a0c', 'font/ttf', '.TTF'],
      ['77aa', 'application/octet-stream', '.bin'],
    ]);
  });

  it('points every file at the host that served the manifest', () => {
    const placed = placeManifest(manifest, 'https://app.example.dev');
    expect(placed.launchAsset.url).toBe('https://app.example.dev/_expo/static/js/ios/entry-abc.js');
    expect(placed.assets[0]?.url).toBe('https://app.example.dev/assets/5f1e');
    expect(manifest.assets[0]?.url).toBe('/assets/5f1e');
  });

  it('only knows the phone platforms', () => {
    expect(platformOf('ios')).toBe('ios');
    expect(platformOf('android')).toBe('android');
    expect(platformOf('web')).toBeNull();
    expect(platformOf(null)).toBeNull();
  });

  it('answers with the headers Expo Go expects', () => {
    const headers = manifestHeaders();
    expect(headers.get('content-type')).toBe('application/expo+json');
    expect(headers.get('expo-protocol-version')).toBe('0');
    expect(headers.get('expo-sfv-version')).toBe('0');
  });

  it('shows the app splash while Expo Go loads it', () => {
    const appConfig = withLoadingScreen(
      {
        name: 'FiberMax',
        plugins: [
          'expo-router',
          ['expo-splash-screen', { image: './splash-max.png', backgroundColor: '#CEEBF8' }],
        ],
      },
      { splash: '/brand/splash.png', icon: '/brand/icon.png' },
    );
    const placed = placeManifest(buildManifest({ ...input, appConfig }), 'https://app.example.dev');
    expect(placed.extra.expoClient.iconUrl).toBe('https://app.example.dev/brand/icon.png');
    expect(placed.extra.expoClient.splash).toEqual({
      image: './splash-max.png',
      imageUrl: 'https://app.example.dev/brand/splash.png',
      backgroundColor: '#CEEBF8',
      resizeMode: 'contain',
    });
  });
});
