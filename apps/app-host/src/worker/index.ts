import { manifestHeaders, placeManifest, platformOf } from '../manifest';
import type { AppManifest } from '../manifest';

type Env = {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
};

const LANDING_URL = 'https://fibermax-landing.zomdu-web.workers.dev/';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const platform = platformOf(
      request.headers.get('expo-platform') ?? url.searchParams.get('platform'),
    );
    if (!platform) return Response.redirect(LANDING_URL, 302);
    const stored = await env.ASSETS.fetch(
      new Request(new URL(`/manifests/${platform}.json`, url.origin)),
    );
    if (!stored.ok) return new Response('The app is not published yet.', { status: 503 });
    const manifest = placeManifest((await stored.json()) as AppManifest, `https://${url.host}`);
    return new Response(JSON.stringify(manifest), { headers: manifestHeaders() });
  },
};
