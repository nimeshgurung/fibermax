import { createReadStream, existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { mediaFiles, mediaRoot } from './src/shared/catalogue';

const renders = resolve(import.meta.dirname, '../marketing/out');

const contentTypes: Readonly<Record<string, string>> = {
  '.mp4': 'video/mp4',
  '.webp': 'image/webp',
};

function serveMedia(): Plugin {
  return {
    name: 'serve-marketing-media',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(mediaRoot, (request, response, next) => {
        const file = decodeURIComponent((request.url ?? '').slice(1));
        if (!mediaFiles.includes(file)) {
          next();
          return;
        }
        response.setHeader('Content-Type', contentTypes[file.slice(file.lastIndexOf('.'))] ?? '');
        createReadStream(join(renders, file)).pipe(response);
      });
    },
  };
}

function copyMedia(): Plugin {
  let outDir = '';
  return {
    name: 'copy-marketing-media',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const missing = mediaFiles.filter((file) => !existsSync(join(renders, file)));
      if (missing.length > 0) {
        throw new Error(`Render these into apps/marketing/out first: ${missing.join(', ')}`);
      }
      for (const file of mediaFiles) {
        const target = join(outDir, mediaRoot, file);
        mkdirSync(dirname(target), { recursive: true });
        copyFileSync(join(renders, file), target);
      }
    },
  };
}

export default defineConfig({ plugins: [serveMedia(), copyMedia()] });
