import { contentRange } from './byte-range.utils';

type StoredFilm = {
  body: ReadableStream;
  size: number;
  httpEtag: string;
  range?: { offset?: number; length?: number };
};

type FilmBucket = {
  get: (key: string, options?: { range?: Headers }) => Promise<StoredFilm | null>;
};

type Env = {
  FILMS: FilmBucket;
  ASSETS: { fetch: (request: Request) => Promise<Response> };
};

const filmPath = /^\/media\/(.+\.mp4)$/;

function filmHeaders(film: StoredFilm, length: number) {
  return new Headers({
    'Content-Type': 'video/mp4',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=86400',
    'Content-Length': String(length),
    ETag: film.httpEtag,
  });
}

function filmResponse(film: StoredFilm, ranged: boolean) {
  if (!ranged) return new Response(film.body, { headers: filmHeaders(film, film.size) });
  const start = film.range?.offset ?? 0;
  const length = film.range?.length ?? film.size - start;
  const headers = filmHeaders(film, length);
  headers.set('Content-Range', contentRange({ start, end: start + length - 1 }, film.size));
  return new Response(film.body, { status: 206, headers });
}

export default {
  async fetch(request: Request, env: Env) {
    const key = filmPath.exec(new URL(request.url).pathname)?.[1];
    if (key === undefined) return env.ASSETS.fetch(request);
    const ranged = request.headers.has('Range');
    const film = await env.FILMS.get(key, ranged ? { range: request.headers } : {});
    return film === null ? new Response('Not found', { status: 404 }) : filmResponse(film, ranged);
  },
};
