import { join, resolve, sep } from 'node:path';
import { fakeApiOrigin, webBuildDir, webPort } from './e2e.constants';

const mobileApp = resolve(import.meta.dir, '../../../apps/mobile');

function exportWebBuild() {
  const build = Bun.spawnSync(
    ['npx', 'expo', 'export', '--platform', 'web', '--clear', '--output-dir', webBuildDir],
    {
      cwd: mobileApp,
      stdout: 'inherit',
      stderr: 'inherit',
      env: { ...process.env, EXPO_PUBLIC_API_URL: fakeApiOrigin, CI: '1' },
    },
  );
  if (build.exitCode !== 0) throw new Error(`The web export failed (${build.exitCode}).`);
}

async function staticFile(pathname: string): Promise<Response> {
  const wanted = resolve(webBuildDir, `.${decodeURIComponent(pathname)}`);
  const inside = wanted.startsWith(`${webBuildDir}${sep}`);
  const file = Bun.file(wanted);
  if (inside && (await file.exists())) return new Response(file);
  return new Response(Bun.file(join(webBuildDir, 'index.html')), {
    headers: { 'Content-Type': 'text/html' },
  });
}

exportWebBuild();

Bun.serve({
  port: webPort,
  fetch: (request) => staticFile(new URL(request.url).pathname),
});

console.log(`Serving the web build on port ${webPort}`);
