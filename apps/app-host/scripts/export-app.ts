import { execFileSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildManifest,
  manifestPlatforms,
  splashSettingsOf,
  withLoadingScreen,
} from '../src/manifest';
import type { ExportedFile } from '../src/manifest';

type ExportedEntry = { path: string; ext: string };
type ExportMetadata = {
  fileMetadata: Record<string, { bundle: string; assets: ExportedEntry[] }>;
};

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://fibermax-api.zomdu-web.workers.dev';
const SCOPE_KEY = '@anonymous/fibermax-1b0f2c5e-8d3a-4f61-9c27-5e4a7b9d2f10';

const hostRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const mobileRoot = resolve(hostRoot, '../mobile');
const outDir = join(hostRoot, 'dist');

function expo(args: string[]): string {
  return execFileSync('npx', ['expo', ...args], {
    cwd: mobileRoot,
    env: { ...process.env, EXPO_PUBLIC_API_URL: API_URL },
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'],
    maxBuffer: 64 * 1024 * 1024,
  });
}

function exportedFile(entry: ExportedEntry): ExportedFile {
  const bytes = readFileSync(join(outDir, entry.path));
  return {
    ...entry,
    sha256: createHash('sha256').update(bytes).digest('base64url'),
    md5: createHash('md5').update(bytes).digest('hex'),
  };
}

function brandFile(source: unknown, name: string): string {
  if (typeof source !== 'string') throw new Error(`The app config has no image for ${name}.`);
  mkdirSync(join(outDir, 'brand'), { recursive: true });
  copyFileSync(resolve(mobileRoot, source), join(outDir, 'brand', name));
  return `/brand/${name}`;
}

rmSync(outDir, { recursive: true, force: true });
expo([
  'export',
  '--platform',
  'ios',
  '--platform',
  'android',
  '--no-bytecode',
  '--output-dir',
  outDir,
]);
const appConfig = JSON.parse(expo(['config', '--type', 'public', '--json'])) as Record<
  string,
  unknown
>;
const sdkVersion = String(appConfig.sdkVersion);
const expoClient = withLoadingScreen(appConfig, {
  splash: brandFile(splashSettingsOf(appConfig).image, 'splash.png'),
  icon: brandFile(appConfig.icon, 'icon.png'),
});
const metadata = JSON.parse(readFileSync(join(outDir, 'metadata.json'), 'utf8')) as ExportMetadata;
const id = randomUUID();
const createdAt = new Date().toISOString();

mkdirSync(join(outDir, 'manifests'), { recursive: true });
for (const platform of manifestPlatforms) {
  const files = metadata.fileMetadata[platform];
  if (!files) throw new Error(`The export has no ${platform} bundle.`);
  const manifest = buildManifest({
    id,
    createdAt,
    sdkVersion,
    scopeKey: SCOPE_KEY,
    appConfig: expoClient,
    bundle: exportedFile({ path: files.bundle, ext: 'js' }),
    assets: files.assets.map(exportedFile),
  });
  writeFileSync(join(outDir, 'manifests', `${platform}.json`), JSON.stringify(manifest));
}
console.log(`Exported update ${id} for SDK ${sdkVersion} to ${outDir}`);
