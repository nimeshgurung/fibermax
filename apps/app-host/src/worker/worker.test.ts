import { describe, expect, it } from 'vitest';
import worker from '.';

const stored = {
  id: 'update',
  createdAt: '2026-12-11T12:00:00.000Z',
  runtimeVersion: 'exposdk:58.0.0',
  launchAsset: { hash: 'h', key: 'k', contentType: 'application/javascript', url: '/bundle.js' },
  assets: [
    { hash: 'a', key: 'a', contentType: 'image/png', fileExtension: '.png', url: '/assets/a' },
  ],
  metadata: {},
  extra: { eas: {}, expoClient: { sdkVersion: '58.0.0' }, scopeKey: '@anonymous/fibermax' },
};

function envWith(files: Record<string, unknown>) {
  const asked: string[] = [];
  return {
    asked,
    env: {
      ASSETS: {
        fetch: (request: Request) => {
          const path = new URL(request.url).pathname;
          asked.push(path);
          const body = files[path];
          return Promise.resolve(
            body ? Response.json(body) : new Response('Not found', { status: 404 }),
          );
        },
      },
    },
  };
}

describe('app host worker', () => {
  it('serves the platform manifest with absolute https urls', async () => {
    const { env, asked } = envWith({ '/manifests/ios.json': stored });
    const response = await worker.fetch(
      new Request('http://app.example.dev/', { headers: { 'expo-platform': 'ios' } }),
      env,
    );
    const body = (await response.json()) as typeof stored;
    expect(asked).toEqual(['/manifests/ios.json']);
    expect(response.headers.get('content-type')).toBe('application/expo+json');
    expect(body.launchAsset.url).toBe('https://app.example.dev/bundle.js');
    expect(body.assets[0]?.url).toBe('https://app.example.dev/assets/a');
  });

  it('accepts the platform as a query parameter', async () => {
    const { env, asked } = envWith({ '/manifests/android.json': stored });
    const response = await worker.fetch(
      new Request('https://app.example.dev/?platform=android'),
      env,
    );
    expect(response.status).toBe(200);
    expect(asked).toEqual(['/manifests/android.json']);
  });

  it('sends browsers to the landing page', async () => {
    const { env } = envWith({});
    const response = await worker.fetch(new Request('https://app.example.dev/'), env);
    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe(
      'https://fibermax-landing.zomdu-web.workers.dev/',
    );
  });

  it('says so when nothing has been published', async () => {
    const { env } = envWith({});
    const response = await worker.fetch(
      new Request('https://app.example.dev/', { headers: { 'expo-platform': 'ios' } }),
      env,
    );
    expect(response.status).toBe(503);
  });
});
