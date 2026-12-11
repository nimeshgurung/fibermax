export type AppPlatform = 'ios' | 'android';

export type ExportedFile = {
  path: string;
  ext: string;
  sha256: string;
  md5: string;
};

export type ManifestAsset = {
  hash: string;
  key: string;
  contentType: string;
  fileExtension?: string;
  url: string;
};

export type AppManifest = {
  id: string;
  createdAt: string;
  runtimeVersion: string;
  launchAsset: ManifestAsset;
  assets: ManifestAsset[];
  metadata: Record<string, never>;
  extra: {
    eas: Record<string, never>;
    expoClient: Record<string, unknown>;
    scopeKey: string;
  };
};

export type ManifestInput = {
  id: string;
  createdAt: string;
  sdkVersion: string;
  scopeKey: string;
  appConfig: Record<string, unknown>;
  bundle: ExportedFile;
  assets: readonly ExportedFile[];
};
