import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { tallyRoute } from './routes/tally';
import { tweaksRoute } from './routes/tweaks';
import { voiceTokenRoute } from './routes/voice-token';
import type { ApiEnv } from './shared/worker-env';

const app = new Hono<ApiEnv>();

app.use(
  '*',
  cors({
    origin: '*',
    allowMethods: ['GET', 'POST', 'OPTIONS'],
    allowHeaders: ['Content-Type'],
    maxAge: 86_400,
  }),
);

app.get('/health', (c) => c.json({ ok: true }));
app.route('/', tallyRoute);
app.route('/', tweaksRoute);
app.route('/', voiceTokenRoute);

app.notFound((c) => c.json({ error: 'Not found.' }, 404));
app.onError((error, c) => {
  console.error('unhandled error', error);
  return c.json({ error: 'Something went wrong.' }, 500);
});

export default app;
