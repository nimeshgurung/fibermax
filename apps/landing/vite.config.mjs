import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { DRAG_SCROLL } from './drag-scroll.mjs';
import { GARDEN_MOTION } from './garden-motion.mjs';
import { STATUS_BAR, STATUS_STYLE } from './status-bar.mjs';

const PROTOTYPE_BUILD = fileURLToPath(
  new URL('../../explorations/challenges/build.py', import.meta.url),
);
const PROTOTYPE_PAGE = fileURLToPath(
  new URL('../../explorations/challenges/dist/index.html', import.meta.url),
);
const COPY_NAME = 'app.html';
const LANDING_STYLE =
  '<style data-landing>.brief,.cap{opacity:.001!important;pointer-events:none!important}@media (max-width:1120px){.brief{display:none!important}}.cl-f>span{white-space:normal;overflow:visible;text-overflow:clip;text-wrap:balance}';
const HIDDEN_PARTS = [
  ['<aside class="brief">', '<aside class="brief" inert aria-hidden="true">'],
  ['<p class="cap" id="cap">', '<p class="cap" id="cap" inert aria-hidden="true">'],
  ["    setTab('challenges', true);\n    window.fibermax", '    window.fibermax'],
];

function once(page, from, to) {
  if (page.split(from).length !== 2) throw new Error(`The prototype page needs one ${from}`);
  return page.replace(from, to);
}

function buildPrototypeCopy() {
  execFileSync('python3', [PROTOTYPE_BUILD], { stdio: ['ignore', 'ignore', 'inherit'] });
  const page = readFileSync(PROTOTYPE_PAGE, 'utf8');
  const hidden = [...HIDDEN_PARTS, ...GARDEN_MOTION, ...STATUS_BAR].reduce(
    (copy, [from, to]) => once(copy, from, to),
    page,
  );
  const styled = once(hidden, '</head>', `${LANDING_STYLE}${STATUS_STYLE}</style></head>`);
  return once(styled, '</body>', DRAG_SCROLL);
}

function prototypeCopy() {
  let page = '';
  const current = () => (page ||= buildPrototypeCopy());
  return {
    name: 'fibermax-prototype-copy',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (request.url?.split(/[?#]/)[0] !== `/${COPY_NAME}`) {
          next();
          return;
        }
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(current());
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: COPY_NAME, source: current() });
    },
  };
}

export default defineConfig({
  plugins: [prototypeCopy()],
});
