import type { Page, Route } from '@playwright/test';
import { fakeApiOrigin } from './e2e.constants';

type Answer = 'ok' | 'fail' | 'fail-once';

type ApiPlan = { tally?: Answer; tweaks?: Answer };

type ApiLog = { tally: unknown[]; tweaks: unknown[] };

export const typedDay = 'Porridge for breakfast, a ham sandwich at lunch and lentil soup for tea.';

const tally = {
  foods: [
    { words: 'porridge', label: 'Porridge', grams: 4, group: 'grains' },
    { words: 'ham sandwich', label: 'Ham sandwich', grams: 4, group: 'grains' },
    { words: 'lentil soup', label: 'Lentil soup', grams: 7, group: 'legumes' },
  ],
  totalGrams: 15,
  reply: 'Lentils at tea! I like you already.',
};

const tweaks = {
  tweaks: [
    {
      id: 'flax-porridge',
      title: 'Flax on porridge',
      why: 'A spoonful of seeds stirs in and nobody notices.',
      grams: 3,
      group: 'nuts-seeds',
      replaces: null,
    },
    {
      id: 'apple-afternoon',
      title: 'An apple at four',
      why: 'Sweet, quick, and it fits in a pocket.',
      grams: 4,
      group: 'fruit',
      replaces: null,
    },
  ],
};

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
};

function answerFor(plan: Answer, attempt: number): 'ok' | 'fail' {
  if (plan === 'fail-once') return attempt === 1 ? 'fail' : 'ok';
  return plan;
}

async function reply(route: Route, outcome: 'ok' | 'fail', body: unknown) {
  if (outcome === 'fail') {
    await route.fulfill({ status: 503, headers: corsHeaders, json: { error: 'Try later.' } });
    return;
  }
  await route.fulfill({ status: 200, headers: corsHeaders, json: body });
}

export async function mockOnboardingApi(page: Page, plan: ApiPlan = {}): Promise<ApiLog> {
  const log: ApiLog = { tally: [], tweaks: [] };
  await page.route(`${fakeApiOrigin}/**`, async (route) => {
    const request = route.request();
    if (request.method() === 'OPTIONS') {
      await route.fulfill({ status: 204, headers: corsHeaders });
      return;
    }
    const { pathname } = new URL(request.url());
    if (pathname === '/onboarding/tally') {
      log.tally.push(request.postDataJSON());
      await reply(route, answerFor(plan.tally ?? 'ok', log.tally.length), tally);
      return;
    }
    if (pathname === '/onboarding/tweaks') {
      log.tweaks.push(request.postDataJSON());
      await reply(route, answerFor(plan.tweaks ?? 'ok', log.tweaks.length), tweaks);
      return;
    }
    await route.fulfill({ status: 404, headers: corsHeaders, json: { error: 'Not mocked.' } });
  });
  return log;
}
