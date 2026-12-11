import type {
  AppManifest,
  AppPlatform,
  ExportedFile,
  ManifestAsset,
  ManifestInput,
} from './manifest.types';
import { placeLoadingScreen } from './loading-screen.utils';

const CONTENT_TYPES: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  ttf: 'font/ttf',
  otf: 'font/otf',
  json: 'application/json',
  mp4: 'video/mp4',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
};

export const manifestPlatforms: readonly AppPlatform[] = ['ios', 'android'];

export function platformOf(value: string | null): AppPlatform | null {
  return manifestPlatforms.find((platform) => platform === value) ?? null;
}

function contentTypeOf(ext: string): string {
  return CONTENT_TYPES[ext.toLowerCase()] ?? 'application/octet-stream';
}

function assetEntry(file: ExportedFile): ManifestAsset {
  return {
    hash: file.sha256,
    key: file.md5,
    contentType: contentTypeOf(file.ext),
    fileExtension: `.${file.ext}`,
    url: `/${file.path}`,
  };
}

export function buildManifest(input: ManifestInput): AppManifest {
  return {
    id: input.id,
    createdAt: input.createdAt,
    runtimeVersion: `exposdk:${input.sdkVersion}`,
    launchAsset: {
      hash: input.bundle.sha256,
      key: input.bundle.md5,
      contentType: 'application/javascript',
      url: `/${input.bundle.path}`,
    },
    assets: input.assets.map(assetEntry),
    metadata: {},
    extra: { eas: {}, expoClient: input.appConfig, scopeKey: input.scopeKey },
  };
}

function placeAsset(asset: ManifestAsset, origin: string): ManifestAsset {
  return { ...asset, url: new URL(asset.url, origin).href };
}

export function placeManifest(manifest: AppManifest, origin: string): AppManifest {
  return {
    ...manifest,
    launchAsset: placeAsset(manifest.launchAsset, origin),
    assets: manifest.assets.map((asset) => placeAsset(asset, origin)),
    extra: {
      ...manifest.extra,
      expoClient: placeLoadingScreen(manifest.extra.expoClient, origin),
    },
  };
}

export function manifestHeaders(): Headers {
  return new Headers({
    'content-type': 'application/expo+json',
    'expo-protocol-version': '0',
    'expo-sfv-version': '0',
    'cache-control': 'private, max-age=0',
  });
}
