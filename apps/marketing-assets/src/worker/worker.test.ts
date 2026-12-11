import { describe, expect, it } from 'vitest';
import { byteRange } from './byte-range.utils';
import worker from './index';

const SIZE = 1000;

const film = (range?: { offset: number; length: number }) => ({
  body: new ReadableStream(),
  size: SIZE,
  httpEtag: '"tag"',
  range,
});

const env = (stored: ReturnType<typeof film> | null) => ({
  FILMS: { get: () => Promise.resolve(stored) },
  ASSETS: { fetch: () => Promise.resolve(new Response('asset')) },
});

const ask = (path: string, headers: Record<string, string> = {}) =>
  new Request(`https://assets.test${path}`, { headers });

describe('films worker', () => {
  it('serves a requested slice of a film so players can seek and loop', async () => {
    const response = await worker.fetch(
      ask('/media/three-pm/video.mp4', { Range: 'bytes=100-199' }),
      env(film({ offset: 100, length: 100 })),
    );
    expect(response.status).toBe(206);
    expect(response.headers.get('Content-Range')).toBe('bytes 100-199/1000');
    expect(response.headers.get('Accept-Ranges')).toBe('bytes');
  });

  it('serves the whole film when no range is asked for', async () => {
    const response = await worker.fetch(ask('/media/three-pm/video.mp4'), env(film()));
    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Length')).toBe('1000');
  });

  it('answers 404 for a film that is not stored', async () => {
    const response = await worker.fetch(ask('/media/missing/video.mp4'), env(null));
    expect(response.status).toBe(404);
  });

  it('hands everything else to the static assets', async () => {
    const response = await worker.fetch(ask('/media/three-pm/poster.webp'), env(null));
    expect(await response.text()).toBe('asset');
  });

  it('reads byte ranges the way browsers send them', () => {
    expect(byteRange('bytes=0-99', SIZE)).toEqual({ start: 0, end: 99 });
    expect(byteRange('bytes=900-', SIZE)).toEqual({ start: 900, end: 999 });
    expect(byteRange('bytes=-100', SIZE)).toEqual({ start: 900, end: 999 });
    expect(byteRange('bytes=0-5000', SIZE)).toEqual({ start: 0, end: 999 });
    expect(byteRange(undefined, SIZE)).toBeNull();
  });
});
